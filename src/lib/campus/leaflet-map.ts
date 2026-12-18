import type { CampusBuilding } from '@/lib/cms/types';
import type { Locale } from '@/lib/i18n/navigation';

export function osmUrl(lat: number, lng: number): string {
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    document.documentElement.getAttribute('data-motion') === 'reduced' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export interface CampusLeafletController {
  syncMarkers(buildings: CampusBuilding[], selectedId: string | null, locale: Locale, fitToBounds: boolean): void;
  focusBuilding(building: CampusBuilding): void;
  destroy(): void;
}

export async function createCampusLeafletMap(
  container: HTMLElement,
  onSelect: (id: string) => void
): Promise<CampusLeafletController> {
  const L = (await import('leaflet')).default;
  const map = L.map(container, {
    center: [49.8355, 24.0125],
    zoom: 15,
    scrollWheelZoom: false
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
  }).addTo(map);

  const layer = L.layerGroup().addTo(map);
  let destroyed = false;

  const syncMarkers: CampusLeafletController['syncMarkers'] = (
    buildings,
    selectedId,
    locale,
    fitToBounds
  ) => {
    if (destroyed) return;
    layer.clearLayers();
    const uk = locale === 'uk';

    for (const b of buildings) {
      const active = selectedId === b.id;
      const size = active ? 18 : 14;
      const icon = L.divIcon({
        className: 'lpnu-pin-wrap',
        html: `<span class="lpnu-pin lpnu-pin--${b.type}${active ? ' lpnu-pin--active' : ''}"></span>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2]
      });

      const title = `${uk ? b.codeUk : b.codeEn}: ${uk ? b.nameUk : b.nameEn}`;
      const marker = L.marker([b.lat, b.lng], {
        icon,
        title,
        alt: title,
        zIndexOffset: active ? 600 : 0
      });
      marker.bindTooltip(title, { direction: 'top', offset: [0, -10] });
      marker.on('click', () => onSelect(b.id));
      marker.addTo(layer);
    }

    if (fitToBounds && buildings.length > 0) {
      const reduced = prefersReducedMotion();
      if (buildings.length === 1) {
        const only = buildings[0];
        if (reduced) map.setView([only.lat, only.lng], 16, { animate: false });
        else map.flyTo([only.lat, only.lng], 16, { duration: 0.65 });
      } else {
        const bounds = L.latLngBounds(buildings.map((b) => [b.lat, b.lng] as [number, number]));
        map.fitBounds(bounds, { padding: [36, 36], maxZoom: 16, animate: !reduced });
      }
    }
  };

  const focusBuilding: CampusLeafletController['focusBuilding'] = (building) => {
    if (destroyed) return;
    const targetZoom = Math.max(map.getZoom(), 16);
    if (prefersReducedMotion()) {
      map.setView([building.lat, building.lng], targetZoom, { animate: false });
    } else {
      map.flyTo([building.lat, building.lng], targetZoom, { duration: 0.75 });
    }
  };

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    map.remove();
  };

  return { syncMarkers, focusBuilding, destroy };
}
