import type { CampusBuilding } from '@/lib/cms/types';

export interface ProjectedPoint {
  x: number;
  y: number;
  inset?: 'north' | 'south' | 'east';
}

export function projectCampusBuilding(b: CampusBuilding): ProjectedPoint {
  if (b.id === 'bldg-ipmt') return { x: 96, y: 66, inset: 'north' };
  if (b.id === 'bldg-19') return { x: 560, y: 126, inset: 'east' };
  if (b.id === 'dorm-14') return { x: 506, y: 362, inset: 'south' };
  if (b.id === 'dorm-15') return { x: 562, y: 362, inset: 'south' };

  // Main campus + lower dormitory zone expanded across readable viewport
  const minLng = 24.0052;
  const maxLng = 24.0192;
  const x = 44 + ((b.lng - minLng) / (maxLng - minLng)) * 412;

  // Piecewise latitude scaling gives academic cluster (49.8348..49.8385) extra breathing room
  const y =
    b.lat >= 49.833
      ? 210 - ((b.lat - 49.8345) / (49.8385 - 49.8345)) * 136
      : 266 + ((49.8305 - b.lat) / (49.8305 - 49.8235)) * 124;

  return {
    x: Math.round(Math.max(28, Math.min(472, x))),
    y: Math.round(Math.max(36, Math.min(392, y)))
  };
}

export function osmUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;
}
