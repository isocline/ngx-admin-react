import { useEffect, useMemo, useRef, useState } from 'react';
import * as L from 'leaflet';
import { EChart } from '../../lib/charts';
import { useTheme } from '../../app/ThemeContext';
import { bubbleLatLong, bubbleMapData } from './bubbleMapData';
import { AngularEl, MapSurface, getMapVariables } from './ui';
import './maps.css';

declare global {
  interface Window {
    google?: any;
    CKEDITOR?: any;
  }
}

const DEFAULT_SEARCH_POSITION = { lat: 53.9, lng: 27.5667 };

L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/assets/img/markers/marker-icon-2x.png',
  iconUrl: '/assets/img/markers/marker-icon.png',
  shadowUrl: '/assets/img/markers/marker-shadow.png',
});

/* ------------------------- Google Maps loader ------------------------- */

let googleMapsPromise: Promise<void> | null = null;

function loadGoogleMaps(apiKey: string): Promise<void> {
  if (window.google?.maps) return Promise.resolve();
  if (googleMapsPromise) return googleMapsPromise;
  googleMapsPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}`;
    script.async = true;
    script.defer = true;
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      script.remove();
      googleMapsPromise = null;
      reject(new Error('Google Maps load timeout'));
    }, 10000);
    script.onload = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      if (window.google?.maps) resolve();
      else {
        googleMapsPromise = null;
        reject(new Error('Google Maps unavailable'));
      }
    };
    script.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      googleMapsPromise = null;
      reject(new Error('Google Maps failed to load'));
    };
    document.head.appendChild(script);
  });
  return googleMapsPromise;
}

function useGoogleMapsApi(apiKey: string | undefined) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(apiKey ? 'loading' : 'idle');
  useEffect(() => {
    let cancelled = false;
    if (!apiKey) {
      setStatus('idle');
      return;
    }
    if (window.google?.maps) {
      setStatus('ready');
      return;
    }
    setStatus('loading');
    loadGoogleMaps(apiKey)
      .then(() => {
        if (!cancelled) setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [apiKey]);
  return status;
}

function KeylessMapPlaceholder({
  lat,
  lng,
  note = 'Google Maps API key not configured',
  badge = 'Keyless preview',
}: {
  lat: number;
  lng: number;
  note?: string;
  badge?: string;
}) {
  return (
    <div className="keyless-map" role="img" aria-label={`Map preview at ${lat}, ${lng}`}>
      <div className="keyless-map-pin" />
      <div className="keyless-map-badge">{badge}</div>
      <div className="keyless-map-note">
        <strong>{note}</strong>
        Set <code>VITE_GOOGLE_MAPS_API_KEY</code> to load interactive Google Maps. Showing a keyless map preview.
      </div>
      <div className="keyless-map-coords">
        {lat.toFixed(6)}, {lng.toFixed(6)}
      </div>
    </div>
  );
}

function GoogleMapView({
  center,
  zoom,
  height,
  tag,
}: {
  center: { lat: number; lng: number };
  zoom: number;
  height: string;
  tag: string;
}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const status = useGoogleMapsApi(apiKey);
  const [initFailed, setInitFailed] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== 'ready' || !apiKey) return;
    const host = hostRef.current;
    if (!host || !window.google?.maps) return;
    const container = document.createElement('div');
    container.style.width = '100%';
    container.style.height = '100%';
    host.appendChild(container);
    let map: any = null;
    let marker: any = null;
    try {
      map = new window.google.maps.Map(container, {
        center: { lat: center.lat, lng: center.lng },
        zoom,
      });
      marker = new window.google.maps.Marker({
        position: { lat: center.lat, lng: center.lng },
        map,
      });
      setInitFailed(false);
    } catch {
      setInitFailed(true);
      container.remove();
      return;
    }
    return () => {
      try {
        marker?.setMap(null);
        window.google?.maps?.event?.clearInstanceListeners?.(container);
      } catch {
        // ignore cleanup errors
      }
      container.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, apiKey, center.lat, center.lng, zoom]);

  const keyless = status !== 'ready' || initFailed;
  return (
    <MapSurface tag={tag} height={height}>
      <div ref={hostRef} style={{ width: '100%', height: '100%' }} />
      {keyless && <KeylessMapPlaceholder lat={center.lat} lng={center.lng} />}
    </MapSurface>
  );
}

/* ---------------------------- Leaflet maps ---------------------------- */

function LeafletMapView({
  center,
  zoom,
  marker = false,
  tag = 'div',
  height,
  className = '',
}: {
  center: { lat: number; lng: number };
  zoom: number;
  marker?: boolean;
  tag?: string;
  height?: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const [ready, setReady] = useState(false);
  const initialRef = useRef({ center, zoom });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const map = L.map(el, {
      zoom: initialRef.current.zoom,
      center: [initialRef.current.center.lat, initialRef.current.center.lng],
      zoomControl: true,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '...',
    }).addTo(map);
    mapRef.current = map;
    setReady(true);
    const raf = window.requestAnimationFrame(() => {
      try {
        map.invalidateSize();
      } catch {
        // map removed
      }
    });
    return () => {
      window.cancelAnimationFrame(raf);
      markerRef.current = null;
      mapRef.current = null;
      map.remove();
      delete (el as any)._leaflet_id;
      el.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    map.setView([center.lat, center.lng], zoom);
    if (marker) {
      if (!markerRef.current) {
        markerRef.current = L.marker([center.lat, center.lng], { keyboard: false }).addTo(map);
      } else {
        markerRef.current.setLatLng([center.lat, center.lng]);
      }
    }
  }, [ready, center.lat, center.lng, zoom, marker]);

  const style: React.CSSProperties = { width: '100%', height: height ?? '100%' };
  return (
    <MapSurface tag={tag} height={height ?? '100%'} className={className}>
      <div ref={containerRef} style={style} />
    </MapSurface>
  );
}

/* ------------------------------- Pages -------------------------------- */

export function MapsGooglePage() {
  const position = { lat: 51.678418, lng: 7.809007 };
  return (
    <AngularEl tag="ngx-gmaps">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">Google Maps</nb-card-header>
        <nb-card-body className="ngx-scope-nb-card-body">
          <GoogleMapView center={position} zoom={8} height="36.5625rem" tag="agm-map" />
        </nb-card-body>
      </nb-card>
    </AngularEl>
  );
}

function LeafletPageMap() {
  return (
    <LeafletMapView
      center={{ lat: 38.991709, lng: -76.886109 }}
      zoom={5}
      height="var(--card-height-large)"
      className="leaflet-page-map"
      tag="div"
    />
  );
}

export function MapsLeafletPage() {
  return (
    <AngularEl tag="ngx-leaflet">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">Leaflet Maps</nb-card-header>
        <nb-card-body className="ngx-scope-nb-card-body">
          <LeafletPageMap />
        </nb-card-body>
      </nb-card>
    </AngularEl>
  );
}

export function MapsBubblePage() {
  const { theme, themeOptions } = useTheme();
  const [worldMap, setWorldMap] = useState<any>(null);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    fetch('/assets/map/world.json', { signal: controller.signal })
      .then((response) => response.json())
      .then((map) => {
        if (cancelled) return;
        try {
          if (window.echarts?.registerMap) {
            window.echarts.registerMap('world', map);
          }
        } catch {
          // map may already be registered
        }
        setWorldMap(map);
      })
      .catch(() => {
        // aborted or unavailable; leave map loading state
      });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const pointData = useMemo(() => {
    const colors = getMapVariables(theme, themeOptions);
    const geoColors = [colors.primary, colors.info, colors.success, colors.warning, colors.danger];
    return bubbleMapData.map((item) => ({
      ...item,
      color: geoColors[Math.floor(Math.random() * geoColors.length)],
    }));
  }, [theme, themeOptions]);

  const options = useMemo(() => {
    if (!worldMap) return null;
    const colors = getMapVariables(theme, themeOptions);
    const bubbleTheme = colors.bubbleMap;
    const max = pointData.reduce((currentMax, item) => (item.value > currentMax ? item.value : currentMax), -Infinity);
    return {
      title: {
        text: 'World Population (2011)',
        left: 'center',
        top: '16px',
        textStyle: {
          color: bubbleTheme.titleColor,
        },
      },
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          return `${params.name}: ${params.value[2]}`;
        },
      },
      visualMap: {
        show: false,
        min: 0,
        max,
        inRange: {
          symbolSize: [6, 60],
        },
      },
      geo: {
        name: 'World Population (2010)',
        type: 'map',
        map: 'world',
        roam: true,
        label: {
          emphasis: {
            show: false,
          },
        },
        itemStyle: {
          normal: {
            areaColor: bubbleTheme.areaColor,
            borderColor: bubbleTheme.areaBorderColor,
          },
          emphasis: {
            areaColor: bubbleTheme.areaHoverColor,
          },
        },
        zoom: 1.1,
      },
      series: [
        {
          type: 'scatter',
          coordinateSystem: 'geo',
          data: pointData.map((itemOpt) => ({
            name: itemOpt.name,
            value: [
              bubbleLatLong[itemOpt.code].longitude,
              bubbleLatLong[itemOpt.code].latitude,
              itemOpt.value,
            ],
            itemStyle: {
              normal: {
                color: itemOpt.color,
              },
            },
          })),
        },
      ],
    };
  }, [worldMap, theme, themeOptions, pointData]);

  return (
    <AngularEl tag="ngx-bubble-map">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">Bubble Maps</nb-card-header>
        <EChart option={options} className="echarts" />
      </nb-card>
    </AngularEl>
  );
}

/* ----------------------------- Search map ----------------------------- */

const LOCAL_PLACES: { names: string[]; lat: number; lng: number }[] = [
  { names: ['minsk', 'минск'], lat: 53.9, lng: 27.5667 },
  { names: ['gomel', 'гомель'], lat: 52.4345, lng: 30.9754 },
  { names: ['brest', 'брест'], lat: 52.0976, lng: 23.7341 },
  { names: ['grodno', 'гродно'], lat: 53.6667, lng: 23.8333 },
  { names: ['vitebsk', 'витебск'], lat: 55.1833, lng: 30.1667 },
  { names: ['mogilev', 'могилев'], lat: 53.9, lng: 30.3333 },
  { names: ['london'], lat: 51.5074, lng: -0.1278 },
  { names: ['new york', 'new york city', 'nyc'], lat: 40.7128, lng: -74.006 },
  { names: ['paris'], lat: 48.8566, lng: 2.3522 },
  { names: ['berlin'], lat: 52.52, lng: 13.405 },
  { names: ['madrid'], lat: 40.4168, lng: -3.7038 },
  { names: ['rome'], lat: 41.9028, lng: 12.4964 },
  { names: ['moscow', 'москва'], lat: 55.7558, lng: 37.6173 },
  { names: ['kyiv', 'kiev', 'киев'], lat: 50.4501, lng: 30.5234 },
  { names: ['warsaw', 'варшава'], lat: 52.2297, lng: 21.0122 },
  { names: ['amsterdam'], lat: 52.3676, lng: 4.9041 },
  { names: ['tokyo'], lat: 35.6762, lng: 139.6503 },
  { names: ['beijing'], lat: 39.9042, lng: 116.4074 },
  { names: ['sydney'], lat: -33.8688, lng: 151.2093 },
  { names: ['los angeles'], lat: 34.0522, lng: -118.2437 },
  { names: ['chicago'], lat: 41.8781, lng: -87.6298 },
  { names: ['toronto'], lat: 43.6532, lng: -79.3832 },
];

function findLocalPlace(query: string) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;
  const match = LOCAL_PLACES.find((place) =>
    place.names.some((name) => name === normalized || name.includes(normalized) || normalized.includes(name)),
  );
  return match ? { lat: match.lat, lng: match.lng } : null;
}

function SearchMap() {
  const [position, setPosition] = useState(DEFAULT_SEARCH_POSITION);
  const [zoom, setZoom] = useState(12);
  const [query, setQuery] = useState('');
  const aliveRef = useRef(true);
  const requestRef = useRef(0);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  useEffect(() => {
    aliveRef.current = true;
    return () => {
      aliveRef.current = false;
      requestRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (!('geolocation' in navigator)) return;
    let cancelled = false;
    try {
      navigator.geolocation.getCurrentPosition(
        (geo) => {
          if (cancelled || !aliveRef.current) return;
          setPosition((prev) => {
            // Only adopt geolocation when it succeeds; ignore failures silently.
            void prev;
            return { lat: geo.coords.latitude, lng: geo.coords.longitude };
          });
          setZoom(12);
        },
        () => {
          // permission denied / unavailable: keep default Minsk position
        },
        { timeout: 5000, maximumAge: 60000 },
      );
    } catch {
      // geolocation unsupported in this context
    }
    return () => {
      cancelled = true;
    };
  }, []);

  const runSearch = async () => {
    const term = query.trim();
    if (!term) return;
    const local = findLocalPlace(term);
    if (local) {
      setPosition(local);
      setZoom(12);
      return;
    }
    const requestId = ++requestRef.current;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(term)}`,
        { signal: controller.signal, headers: { Accept: 'application/json' } },
      );
      if (!response.ok) return;
      const results = await response.json();
      if (requestId !== requestRef.current || !aliveRef.current) return;
      if (Array.isArray(results) && results.length > 0) {
        const lat = parseFloat(results[0].lat);
        const lng = parseFloat(results[0].lon);
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          setPosition({ lat, lng });
          setZoom(12);
        }
      }
    } catch {
      // network unavailable / aborted: leave map unchanged
    } finally {
      window.clearTimeout(timer);
    }
  };

  return (
    <>
      <AngularEl tag="ngx-search">
        <div className="form-group">
          <input
            placeholder="search for location"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            type="text"
            className="form-control search-location"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                void runSearch();
              }
            }}
            aria-label="Search for location"
          />
        </div>
      </AngularEl>
      <AngularEl tag="ngx-map">
        {apiKey ? (
          <GoogleMapView center={position} zoom={zoom} height="36.5625rem" tag="google-map" />
        ) : (
          <LeafletMapView center={position} zoom={zoom} marker height="36.5625rem" tag="google-map" />
        )}
      </AngularEl>
    </>
  );
}

export function MapsSearchPage() {
  return (
    <AngularEl tag="ngx-search-map">
      <nb-card className="ngx-scope-nb-card">
        <nb-card-header className="ngx-scope-nb-card-header">Google Maps with search</nb-card-header>
        <nb-card-body className="ngx-scope-nb-card-body">
          <SearchMap />
        </nb-card-body>
      </nb-card>
    </AngularEl>
  );
}
