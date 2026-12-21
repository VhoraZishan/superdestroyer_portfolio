import { ASSET_URLS } from './nodes.ts';

export type AssetKey = keyof typeof ASSET_URLS;

export interface PlacedModel {
  id: string;
  asset: AssetKey;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: [number, number, number];
}

export interface ProceduralBox {
  id: string;
  position: [number, number, number];
  dimensions: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  roughness?: number;
  metalness?: number;
  opacity?: number;
}

export interface SectorDefinition {
  id: string;
  worldPosition: [number, number, number];
  models: PlacedModel[];
  proceduralBoxes?: ProceduralBox[];
}

// ─── Sector Definitions ───────────────────────────────────────────────────────
export const SHIP_SECTORS: Record<string, SectorDefinition> = {
  bridge: {
    id: 'bridge',
    worldPosition: [0, 0, 0],
    models: [
      {
        id: 'bridge-holo-table',
        asset: 'holoTable',
        position: [0, 0.1, -1.8],
        rotation: [0, 0, 0],
      },
      {
        id: 'bridge-console-station-left',
        asset: 'consoleStation',
        position: [-4.7, 0.3, -2.0],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'bridge-console-station-right',
        asset: 'consoleStation',
        position: [4.7, 0.3, -2.0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'bridge-captain-chair',
        asset: 'captainChair',
        position: [3.8, 0.3, -0.6],
        rotation: [0, -Math.PI * 0.75, 0],
      },
      {
        id: 'bridge-wall-console-left',
        asset: 'wallConsole',
        position: [-5.8, 1.2, 0],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'bridge-wall-console-right',
        asset: 'wallConsole',
        position: [5.8, 1.2, 0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'bridge-railing-01',
        asset: 'railing2m',
        position: [-3.0, 0.1, -5.8],
      },
      {
        id: 'bridge-railing-02',
        asset: 'railing2m',
        position: [-1.0, 0.1, -5.8],
      },
      {
        id: 'bridge-railing-03',
        asset: 'railing2m',
        position: [1.0, 0.1, -5.8],
      },
      {
        id: 'bridge-railing-04',
        asset: 'railing2m',
        position: [3.0, 0.1, -5.8],
      },
      {
        id: 'bridge-bulkhead-door-rear',
        asset: 'bulkheadDoor',
        position: [0, 0, 2.0],
        rotation: [0, Math.PI, 0],
      },
    ],
    proceduralBoxes: [
      {
        id: 'bridge-deck-main',
        position: [0, 0, -2.5],
        dimensions: [12, 0.2, 9],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-walkway-left',
        position: [-4.8, 0.2, -2.5],
        dimensions: [2.4, 0.2, 9],
        color: '#e2e8f0',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-walkway-right',
        position: [4.8, 0.2, -2.5],
        dimensions: [2.4, 0.2, 9],
        color: '#e2e8f0',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-ceiling',
        position: [0, 3.7, -2.5],
        dimensions: [12, 0.2, 9],
        color: '#1a2332',
        roughness: 0.6,
        metalness: 0.5,
      },
      {
        id: 'bridge-floodlight-center',
        position: [0, 3.58, -2.5],
        dimensions: [0.4, 0.06, 7],
        color: '#ffffff',
      },
      {
        id: 'bridge-floodlight-left',
        position: [-3.5, 3.58, -2.5],
        dimensions: [0.25, 0.06, 7],
        color: '#ffffff',
      },
      {
        id: 'bridge-floodlight-right',
        position: [3.5, 3.58, -2.5],
        dimensions: [0.25, 0.06, 7],
        color: '#ffffff',
      },
      {
        id: 'bridge-wall-left',
        position: [-6.0, 1.85, -2.5],
        dimensions: [0.2, 3.5, 9],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-wall-right',
        position: [6.0, 1.85, -2.5],
        dimensions: [0.2, 3.5, 9],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-rear-bulkhead-left',
        position: [-3.9, 1.85, 2.0],
        dimensions: [4.2, 3.5, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-rear-bulkhead-right',
        position: [3.9, 1.85, 2.0],
        dimensions: [4.2, 3.5, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-rear-bulkhead-lintel',
        position: [0, 3.1, 2.0],
        dimensions: [3.6, 1.0, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-mullion-01',
        position: [-5.8, 1.85, -6.8],
        dimensions: [0.22, 3.5, 0.25],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-mullion-02',
        position: [-1.95, 1.85, -6.8],
        dimensions: [0.22, 3.5, 0.25],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-mullion-03',
        position: [1.95, 1.85, -6.8],
        dimensions: [0.22, 3.5, 0.25],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-mullion-04',
        position: [5.8, 1.85, -6.8],
        dimensions: [0.22, 3.5, 0.25],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-header',
        position: [0, 3.5, -6.8],
        dimensions: [11.8, 0.2, 0.3],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
      {
        id: 'bridge-window-sill',
        position: [0, 0.15, -6.8],
        dimensions: [11.8, 0.2, 0.3],
        color: '#cbd5e1',
        roughness: 0.4,
        metalness: 0.1,
      },
    ],
  },

  armory: {
    id: 'armory',
    worldPosition: [0, 0, 4.5],
    models: [
      {
        id: 'armory-locker-bank-left',
        asset: 'lockerBank',
        position: [-2.7, 0.1, -1.2],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'armory-storage-crate-left',
        asset: 'storageCrate',
        position: [-2.6, 0.1, 1.1],
        rotation: [0, 0.2, 0],
      },
      {
        id: 'armory-wall-console-left',
        asset: 'wallConsole',
        position: [-2.8, 1.2, 0],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'armory-locker-bank-right',
        asset: 'lockerBank',
        position: [2.7, 0.1, -1.2],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'armory-crate-tall-right',
        asset: 'crateTall',
        position: [2.6, 0.1, 1.1],
        rotation: [0, -0.15, 0],
      },
      {
        id: 'armory-wall-console-right',
        asset: 'wallConsole',
        position: [2.8, 1.2, 0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'armory-bulkhead-door-south',
        asset: 'bulkheadDoor',
        position: [0, 0, -2.5],
        rotation: [0, 0, 0],
      },
      {
        id: 'armory-bulkhead-door-north',
        asset: 'bulkheadDoor',
        position: [0, 0, 2.5],
        rotation: [0, Math.PI, 0],
      },
    ],
    proceduralBoxes: [
      {
        id: 'armory-deck-floor',
        position: [0, 0, 0],
        dimensions: [6.0, 0.2, 5.0],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-ceiling',
        position: [0, 3.2, 0],
        dimensions: [6.0, 0.2, 5.0],
        color: '#1a2332',
        roughness: 0.6,
        metalness: 0.5,
      },
      {
        id: 'armory-light-strip',
        position: [0, 3.08, 0],
        dimensions: [0.4, 0.05, 4.6],
        color: '#ffffff',
      },
      {
        id: 'armory-wall-left',
        position: [-3.0, 1.6, 0],
        dimensions: [0.2, 3.0, 5.0],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-wall-right',
        position: [3.0, 1.6, 0],
        dimensions: [0.2, 3.0, 5.0],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-south-left',
        position: [-2.0, 1.6, -2.5],
        dimensions: [2.0, 3.0, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-south-right',
        position: [2.0, 1.6, -2.5],
        dimensions: [2.0, 3.0, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-south-lintel',
        position: [0, 2.7, -2.5],
        dimensions: [2.0, 0.8, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-north-left',
        position: [-2.0, 1.6, 2.5],
        dimensions: [2.0, 3.0, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-north-right',
        position: [2.0, 1.6, 2.5],
        dimensions: [2.0, 3.0, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
      {
        id: 'armory-bulkhead-north-lintel',
        position: [0, 2.7, 2.5],
        dimensions: [2.0, 0.8, 0.2],
        color: '#f1f5f9',
        roughness: 0.5,
        metalness: 0.1,
      },
    ],
  },

  junction: {
    id: 'junction',
    worldPosition: [0, 0, 9.0],
    models: [
      {
        id: 'corridor-cross-junction-01',
        asset: 'corridorCross',
        position: [0, 0, 0],
        rotation: [0, 0, 0],
      },
    ],
  },

  cargoBay: {
    id: 'cargoBay',
    worldPosition: [0, 0, 15.0],
    models: [
      {
        id: 'cargo-bay-shell',
        asset: 'cargoBayShell',
        position: [0, 0, 0],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'cargo-container-01',
        asset: 'cargoContainer',
        position: [-2.6, 0.1, 1.5],
        rotation: [0, 0.25, 0],
      },
      {
        id: 'cargo-container-02',
        asset: 'cargoContainer',
        position: [2.6, 0.1, 1.2],
        rotation: [0, -0.2, 0],
      },
      {
        id: 'cargo-crate-tall-01',
        asset: 'crateTall',
        position: [-2.4, 0.1, -1.8],
      },
      {
        id: 'cargo-storage-crate-01',
        asset: 'storageCrate',
        position: [-2.4, 1.3, -1.8],
      },
      {
        id: 'cargo-crate-tall-02',
        asset: 'crateTall',
        position: [2.5, 0.1, -1.6],
      },
      {
        id: 'cargo-storage-crate-02',
        asset: 'storageCrate',
        position: [1.4, 0.1, 3.2],
      },
      {
        id: 'cargo-storage-crate-03',
        asset: 'storageCrate',
        position: [-1.2, 0.1, 3.0],
      },
      {
        id: 'cargo-supply-drum-01',
        asset: 'supplyDrum',
        position: [-2.7, 0.1, 3.2],
      },
      {
        id: 'cargo-supply-drum-02',
        asset: 'supplyDrum',
        position: [-2.2, 0.1, 3.5],
      },
      {
        id: 'cargo-supply-drum-03',
        asset: 'supplyDrum',
        position: [2.7, 0.1, 3.2],
      },
      {
        id: 'cargo-supply-drum-04',
        asset: 'supplyDrum',
        position: [2.3, 0.1, 3.5],
      },
    ],
  },

  warRoom: {
    id: 'warRoom',
    worldPosition: [5.0, 0, 9.0],
    models: [
      {
        id: 'war-room-shell',
        asset: 'roomShell6x6',
        position: [0, 0, 0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'war-room-holo-table',
        asset: 'holoTable',
        position: [0, 0.1, 0],
      },
      {
        id: 'war-room-seat-west',
        asset: 'crewSeat',
        position: [-1.2, 0.1, 0],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'war-room-seat-east',
        asset: 'crewSeat',
        position: [1.2, 0.1, 0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'war-room-seat-north',
        asset: 'crewSeat',
        position: [0, 0.1, -1.2],
        rotation: [0, 0, 0],
      },
      {
        id: 'war-room-seat-south',
        asset: 'crewSeat',
        position: [0, 0.1, 1.2],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'war-room-screen-01',
        asset: 'wallScreen',
        position: [2.8, 1.4, -1.0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'war-room-screen-02',
        asset: 'wallScreen',
        position: [2.8, 1.4, 1.0],
        rotation: [0, -Math.PI / 2, 0],
      },
      {
        id: 'war-room-wall-console',
        asset: 'wallConsole',
        position: [0, 1.2, -2.8],
        rotation: [0, 0, 0],
      },
    ],
  },

  archive: {
    id: 'archive',
    worldPosition: [-6.0, 0, 9.0],
    models: [
      {
        id: 'archive-shell',
        asset: 'roomShell8x8',
        position: [0, 0, 0],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'archive-server-rack-n1',
        asset: 'serverRack',
        position: [-2.0, 0.1, -3.2],
        rotation: [0, 0, 0],
      },
      {
        id: 'archive-server-rack-n2',
        asset: 'serverRack',
        position: [0, 0.1, -3.2],
        rotation: [0, 0, 0],
      },
      {
        id: 'archive-server-rack-n3',
        asset: 'serverRack',
        position: [2.0, 0.1, -3.2],
        rotation: [0, 0, 0],
      },
      {
        id: 'archive-server-rack-s1',
        asset: 'serverRack',
        position: [-2.0, 0.1, 3.2],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'archive-server-rack-s2',
        asset: 'serverRack',
        position: [0, 0.1, 3.2],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'archive-server-rack-s3',
        asset: 'serverRack',
        position: [2.0, 0.1, 3.2],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'archive-console-station',
        asset: 'consoleStation',
        position: [0, 0.1, 0],
        rotation: [0, Math.PI, 0],
      },
      {
        id: 'archive-crew-seat',
        asset: 'crewSeat',
        position: [0, 0.1, -0.9],
        rotation: [0, 0, 0],
      },
      {
        id: 'archive-screen-01',
        asset: 'wallScreen',
        position: [-3.8, 1.4, -1.2],
        rotation: [0, Math.PI / 2, 0],
      },
      {
        id: 'archive-screen-02',
        asset: 'wallScreen',
        position: [-3.8, 1.4, 1.2],
        rotation: [0, Math.PI / 2, 0],
      },
    ],
  },
};

// ─── Helpers to compute world coordinates for all objects ─────────────────────

export interface WorldPlacedModel {
  id: string;
  asset: AssetKey;
  worldPosition: [number, number, number];
  rotation: [number, number, number];
  scale: [number, number, number];
  sectorId: string;
}

export interface WorldProceduralBox {
  id: string;
  worldPosition: [number, number, number];
  dimensions: [number, number, number];
  rotation: [number, number, number];
  color: string;
  roughness: number;
  metalness: number;
  sectorId: string;
}

export function getAllPlacedModels(): WorldPlacedModel[] {
  const result: WorldPlacedModel[] = [];

  for (const sector of Object.values(SHIP_SECTORS)) {
    for (const model of sector.models) {
      result.push({
        id: model.id,
        asset: model.asset,
        worldPosition: [
          sector.worldPosition[0] + model.position[0],
          sector.worldPosition[1] + model.position[1],
          sector.worldPosition[2] + model.position[2],
        ],
        rotation: model.rotation ?? [0, 0, 0],
        scale: model.scale ?? [1, 1, 1],
        sectorId: sector.id,
      });
    }
  }

  return result;
}

export function getAllProceduralBoxes(): WorldProceduralBox[] {
  const result: WorldProceduralBox[] = [];

  for (const sector of Object.values(SHIP_SECTORS)) {
    if (!sector.proceduralBoxes) continue;
    for (const box of sector.proceduralBoxes) {
      result.push({
        id: box.id,
        worldPosition: [
          sector.worldPosition[0] + box.position[0],
          sector.worldPosition[1] + box.position[1],
          sector.worldPosition[2] + box.position[2],
        ],
        dimensions: box.dimensions,
        rotation: box.rotation ?? [0, 0, 0],
        color: box.color,
        roughness: box.roughness ?? 0.5,
        metalness: box.metalness ?? 0.1,
        sectorId: sector.id,
      });
    }
  }

  return result;
}
