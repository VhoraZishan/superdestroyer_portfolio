import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, cloneDocument, unpartition } from '@gltf-transform/functions';
import { ASSET_URLS } from './src/data/nodes.ts';
import { getAllPlacedModels, getAllProceduralBoxes } from './src/data/shipLayout.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODELS_DIR = path.join(__dirname, 'public', 'models');
const EXPORTS_DIR = path.join(__dirname, 'exports');
const OUTPUT_FILE = path.join(EXPORTS_DIR, 'interior.glb');

// ─── Procedural Box Mesh Generator ───────────────────────────────────────────
function createBoxMesh(doc, width, height, depth, material) {
  const mesh = doc.createMesh();
  const prim = doc.createPrimitive();

  const w = width / 2;
  const h = height / 2;
  const d = depth / 2;

  // 24 vertices for 6 faces with proper normals
  const positions = new Float32Array([
    // Front face (+Z)
    -w, -h,  d,   w, -h,  d,   w,  h,  d,  -w,  h,  d,
    // Back face (-Z)
    -w, -h, -d,  -w,  h, -d,   w,  h, -d,   w, -h, -d,
    // Top face (+Y)
    -w,  h, -d,  -w,  h,  d,   w,  h,  d,   w,  h, -d,
    // Bottom face (-Y)
    -w, -h, -d,   w, -h, -d,   w, -h,  d,  -w, -h,  d,
    // Right face (+X)
     w, -h, -d,   w,  h, -d,   w,  h,  d,   w, -h,  d,
    // Left face (-X)
    -w, -h, -d,  -w, -h,  d,  -w,  h,  d,  -w,  h, -d,
  ]);

  const normals = new Float32Array([
    // Front
     0,  0,  1,   0,  0,  1,   0,  0,  1,   0,  0,  1,
    // Back
     0,  0, -1,   0,  0, -1,   0,  0, -1,   0,  0, -1,
    // Top
     0,  1,  0,   0,  1,  0,   0,  1,  0,   0,  1,  0,
    // Bottom
     0, -1,  0,   0, -1,  0,   0, -1,  0,   0, -1,  0,
    // Right
     1,  0,  0,   1,  0,  0,   1,  0,  0,   1,  0,  0,
    // Left
    -1,  0,  0,  -1,  0,  0,  -1,  0,  0,  -1,  0,  0,
  ]);

  const indices = new Uint16Array([
     0,  1,  2,   0,  2,  3,
     4,  5,  6,   4,  6,  7,
     8,  9, 10,   8, 10, 11,
    12, 13, 14,  12, 14, 15,
    16, 17, 18,  16, 18, 19,
    20, 21, 22,  20, 22, 23,
  ]);

  const buffer = doc.getRoot().listBuffers()[0] || doc.createBuffer();
  const posAccessor = doc.createAccessor().setType('VEC3').setArray(positions).setBuffer(buffer);
  const normAccessor = doc.createAccessor().setType('VEC3').setArray(normals).setBuffer(buffer);
  const idxAccessor = doc.createAccessor().setType('SCALAR').setArray(indices).setBuffer(buffer);

  prim.setAttribute('POSITION', posAccessor);
  prim.setAttribute('NORMAL', normAccessor);
  prim.setIndices(idxAccessor);
  if (material) prim.setMaterial(material);

  mesh.addPrimitive(prim);
  return mesh;
}

// ─── Main Export Pipeline ─────────────────────────────────────────────────────
async function exportScene() {
  console.log('====================================================');
  console.log('🚀 Super Destroyer Interior Scene Exporter');
  console.log('====================================================\n');

  // Ensure directories exist
  fs.mkdirSync(MODELS_DIR, { recursive: true });
  fs.mkdirSync(EXPORTS_DIR, { recursive: true });

  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const placedModels = getAllPlacedModels();
  const proceduralBoxes = getAllProceduralBoxes();

  // 1. Identify all unique assets needed
  const uniqueAssets = Array.from(new Set(placedModels.map((m) => m.asset)));
  console.log(`📦 Found ${placedModels.length} placed model instances across ${uniqueAssets.length} unique asset types.`);
  console.log(`🧱 Found ${proceduralBoxes.length} procedural architectural boxes.\n`);

  // 2. Download/Cache missing model files in /public/models/
  for (const assetKey of uniqueAssets) {
    const filePath = path.join(MODELS_DIR, `${assetKey}.glb`);
    if (!fs.existsSync(filePath)) {
      const cdnUrl = ASSET_URLS[assetKey];
      if (!cdnUrl) {
        console.warn(`⚠️ Warning: No URL found for asset "${assetKey}". Skipping.`);
        continue;
      }
      console.log(`⬇️ Downloading [${assetKey}] from CDN...`);
      try {
        const res = await fetch(cdnUrl);
        if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
        const arrayBuf = await res.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(arrayBuf));
        console.log(`  ✓ Cached ${assetKey}.glb (${(arrayBuf.byteLength / 1024).toFixed(1)} KB)`);
      } catch (err) {
        console.error(`  ❌ Failed to download ${assetKey}:`, err.message);
      }
    } else {
      console.log(`  ✓ Local asset cached: ${assetKey}.glb`);
    }
  }

  // 3. Load unique models into gltf-transform Document templates
  console.log('\n🔄 Loading base model templates into memory...');
  const templateDocs = new Map();
  for (const assetKey of uniqueAssets) {
    const filePath = path.join(MODELS_DIR, `${assetKey}.glb`);
    if (fs.existsSync(filePath)) {
      try {
        const doc = await io.read(filePath);
        templateDocs.set(assetKey, doc);
      } catch (err) {
        console.error(`  ❌ Error reading ${assetKey}.glb:`, err.message);
      }
    }
  }

  // 4. Create Master Target Document
  const targetDoc = new Document();
  const mainScene = targetDoc.createScene('SuperDestroyerInterior');

  console.log('\n🏗️ Assembling full interior scene graph with clean node names...');

  // 5. Place each model instance
  let placedCount = 0;
  for (const item of placedModels) {
    const templateDoc = templateDocs.get(item.asset);
    if (!templateDoc) {
      console.warn(`⚠️ Skipping instance "${item.id}" (template not loaded)`);
      continue;
    }

    // Clone template so each instance has independent transforms
    const instDoc = cloneDocument(templateDoc);
    const instScenes = instDoc.getRoot().listScenes();
    const instScene = instScenes[0] || instDoc.createScene();
    const children = instScene.listChildren();

    // Create wrapper node with the clean distinct piece ID
    const wrapperNode = instDoc.createNode(item.id);
    for (const child of children) {
      wrapperNode.addChild(child);
    }
    instScene.addChild(wrapperNode);

    // Apply world transform
    wrapperNode.setTranslation(item.worldPosition);

    const euler = new THREE.Euler(item.rotation[0], item.rotation[1], item.rotation[2], 'XYZ');
    const quat = new THREE.Quaternion().setFromEuler(euler);
    wrapperNode.setRotation([quat.x, quat.y, quat.z, quat.w]);

    wrapperNode.setScale(item.scale);

    // Merge into master document
    mergeDocuments(targetDoc, instDoc);
    placedCount++;
  }

  console.log(`  ✓ Placed ${placedCount} model instances.`);

  // 6. Generate procedural architectural boxes (walls, decks, window frames)
  console.log('🧱 Generating procedural architectural geometry...');
  const materialCache = new Map();

  for (const box of proceduralBoxes) {
    let mat = materialCache.get(box.color);
    if (!mat) {
      const threeColor = new THREE.Color(box.color);
      mat = targetDoc
        .createMaterial(`Mat_${box.color.replace('#', '')}`)
        .setBaseColorFactor([...threeColor.toArray(), 1.0])
        .setRoughnessFactor(box.roughness)
        .setMetallicFactor(box.metalness);
      materialCache.set(box.color, mat);
    }

    const boxMesh = createBoxMesh(
      targetDoc,
      box.dimensions[0],
      box.dimensions[1],
      box.dimensions[2],
      mat
    );

    const boxNode = targetDoc.createNode(box.id);
    boxNode.setMesh(boxMesh);
    boxNode.setTranslation(box.worldPosition);

    if (box.rotation && (box.rotation[0] || box.rotation[1] || box.rotation[2])) {
      const euler = new THREE.Euler(box.rotation[0], box.rotation[1], box.rotation[2], 'XYZ');
      const quat = new THREE.Quaternion().setFromEuler(euler);
      boxNode.setRotation([quat.x, quat.y, quat.z, quat.w]);
    }

    mainScene.addChild(boxNode);
  }

  console.log(`  ✓ Created ${proceduralBoxes.length} architectural mesh nodes.`);

  // 7. Consolidate all merged scenes into the single mainScene
  const allScenes = targetDoc.getRoot().listScenes();
  for (const s of allScenes) {
    if (s === mainScene) continue;
    for (const child of s.listChildren()) {
      mainScene.addChild(child);
    }
    s.dispose();
  }

  // 8. Consolidate all buffers into single binary chunk for GLB compatibility
  console.log('🔄 Consolidating buffers into single binary chunk...');
  await targetDoc.transform(unpartition());

  // 9. Write binary GLB output
  console.log(`\n💾 Writing binary GLB to: ${OUTPUT_FILE}...`);
  const glbBuffer = await io.writeBinary(targetDoc);
  fs.writeFileSync(OUTPUT_FILE, Buffer.from(glbBuffer));

  const fileSizeMb = (glbBuffer.byteLength / (1024 * 1024)).toFixed(2);
  console.log(`\n🎉 Scene export complete!`);
  console.log(`📁 File: ${OUTPUT_FILE}`);
  console.log(`⚖️ Size: ${fileSizeMb} MB`);
  console.log(`📋 Total root nodes in scene: ${mainScene.listChildren().length}`);
  console.log('====================================================\n');
}

exportScene().catch((err) => {
  console.error('❌ Export failed with error:', err);
  process.exit(1);
});
