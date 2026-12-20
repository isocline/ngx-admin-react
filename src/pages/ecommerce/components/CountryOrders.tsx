import { useEffect, useMemo, useRef, useState } from 'react';
import * as L from 'leaflet';
import { NbCard, NbCardBody, NbCardHeader } from '../../../lib/nb';
import { EChart } from '../../../lib/charts';
import { useTheme } from '../../../app/ThemeContext';
import { getCountriesCategories, getCountriesCategoriesData } from '../../../data';
import { buildCountryChartOption } from '../chartOptions';

function CountryOrdersMap({
  countryId,
  onSelect,
}: {
  countryId: string;
  onSelect: (countryName: string) => void;
}) {
  const { themeOptions } = useTheme();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const geoLayerRef = useRef<any>(null);
  const selectedCountryRef = useRef<any>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const currentThemeRef = useRef<any>(themeOptions.variables.countryOrders);
  currentThemeRef.current = themeOptions.variables.countryOrders;
  const [geoData, setGeoData] = useState<any>(null);
  const [mapReady, setMapReady] = useState(false);

  const highlightFeature = (featureLayer: any) => {
    if (!featureLayer) return;
    const currentTheme = currentThemeRef.current;
    featureLayer.setStyle({
      weight: currentTheme.hoveredCountryBorderWidth,
      fillColor: currentTheme.hoveredCountryFillColor,
      color: currentTheme.hoveredCountryBorderColor,
    });

    const browser = (L as any).Browser;
    if (!browser.ie && !browser.opera12 && !browser.edge) {
      featureLayer.bringToFront();
    }
  };

  const resetHighlight = (featureLayer: any) => {
    if (featureLayer && geoLayerRef.current) {
      geoLayerRef.current.resetStyle(featureLayer);
    }
  };

  const highlightSelected = () => {
    highlightFeature(selectedCountryRef.current);
  };

  const selectFeature = (featureLayer: any) => {
    if (!featureLayer) return;
    if (featureLayer !== selectedCountryRef.current) {
      resetHighlight(selectedCountryRef.current);
      highlightFeature(featureLayer);
      selectedCountryRef.current = featureLayer;
      const name = featureLayer.feature?.properties?.name;
      if (name) {
        onSelectRef.current(name);
      }
    }
  };

  const moveout = (featureLayer: any) => {
    if (featureLayer !== selectedCountryRef.current) {
      resetHighlight(featureLayer);
      highlightSelected();
    }
  };

  // Create the Leaflet map once per mount.
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el) return;

    const map = L.map(el, {
      zoom: 2,
      minZoom: 2,
      maxZoom: 6,
      zoomControl: false,
      center: L.latLng({ lat: 38.991709, lng: -76.886109 }),
      maxBounds: new L.LatLngBounds(
        new L.LatLng(-89.98155760646617, -180),
        new L.LatLng(89.99346179538875, 180),
      ),
      maxBoundsViscosity: 1.0,
    });
    mapRef.current = map;
    map.addControl(L.control.zoom({ position: 'bottomright' }));

    const invalidate = () => {
      try {
        map.invalidateSize();
      } catch {
        // map may already be removed
      }
    };

    const timer = setTimeout(invalidate, 0);
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(invalidate);
      resizeObserver.observe(el);
    }
    window.addEventListener('resize', invalidate);

    setMapReady(true);

    return () => {
      clearTimeout(timer);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', invalidate);
      try {
        map.remove();
      } catch {
        // ignore
      }
      mapRef.current = null;
      geoLayerRef.current = null;
      selectedCountryRef.current = null;
    };
  }, []);

  // Fetch the countries GeoJSON once.
  useEffect(() => {
    if (typeof fetch === 'undefined') return;
    let cancelled = false;
    const controller = new AbortController();

    fetch('/assets/leaflet-countries/countries.geo.json', { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => {
        if (!cancelled) {
          setGeoData(data);
        }
      })
      .catch(() => {
        // network/abort errors: leave the map empty
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  // (Re)create the GeoJSON layer when the map, data or theme changes.
  useEffect(() => {
    if (!mapReady || !geoData) return;
    const map = mapRef.current;
    if (!map) return;

    if (geoLayerRef.current) {
      try {
        map.removeLayer(geoLayerRef.current);
      } catch {
        // ignore
      }
      geoLayerRef.current = null;
    }
    selectedCountryRef.current = null;

    const theme = themeOptions.variables.countryOrders;
    currentThemeRef.current = theme;

    const geoLayer = L.geoJSON(geoData as any, {
      style: () => ({
        weight: theme.countryBorderWidth,
        fillColor: theme.countryFillColor,
        fillOpacity: 1,
        color: theme.countryBorderColor,
        opacity: 1,
      }),
      onEachFeature: (_feature: any, layer: any) => {
        layer.on({
          mouseover: (e: any) => highlightFeature(e.target),
          mouseout: (e: any) => moveout(e.target),
          click: (e: any) => selectFeature(e.target),
        });
      },
    });
    geoLayer.addTo(map);
    geoLayerRef.current = geoLayer;

    const layers = (geoLayer as any).getLayers();
    const featureLayer = layers.find((item: any) => item.feature && item.feature.id === countryId);
    selectFeature(featureLayer || null);

    return () => {
      if (geoLayerRef.current === geoLayer) {
        try {
          map.removeLayer(geoLayer);
        } catch {
          // ignore
        }
        geoLayerRef.current = null;
      }
      if (selectedCountryRef.current === featureLayer) {
        selectedCountryRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, geoData, themeOptions, countryId]);

  return (
    <ngx-country-orders-map className="ngx-scope-ngx-country-orders-map">
      <div ref={mapContainerRef}></div>
    </ngx-country-orders-map>
  );
}

function CountryOrdersChart({
  countryName,
  data,
  labels,
  maxValue,
}: {
  countryName: string;
  data: number[];
  labels: string[];
  maxValue: number;
}) {
  const option = useMemo(
    () => (themeOptions: any) =>
      buildCountryChartOption(themeOptions.variables.countryOrders, data, labels, maxValue),
    [data, labels, maxValue],
  );

  return (
    <ngx-country-orders-chart className="ngx-scope-ngx-country-orders-chart">
      <div className="header">
        <span className="caption">Selected Country/Region</span>
        <h2 className="h4">{countryName}</h2>
      </div>
      <EChart option={option} className="echart" />
    </ngx-country-orders-chart>
  );
}

export function CountryOrders() {
  const [countriesCategories] = useState<string[]>(() => getCountriesCategories());
  const [countryName, setCountryName] = useState('');
  const [countryData, setCountryData] = useState<number[]>([]);
  const [isMdUp, setIsMdUp] = useState(() =>
    typeof window === 'undefined' ? true : window.innerWidth >= 768,
  );

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsMdUp(mq.matches);
    onChange();
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const selectCountryById = (name: string) => {
    setCountryName(name);
    setCountryData(getCountriesCategoriesData(name));
  };

  return (
    <ngx-country-orders className="ngx-scope-ngx-country-orders">
      <NbCard className={isMdUp ? 'size-medium' : 'size-giant'}>
        <NbCardHeader>Country Orders Statistics</NbCardHeader>
        <NbCardBody>
          <CountryOrdersMap countryId="USA" onSelect={selectCountryById} />
          <CountryOrdersChart
            countryName={countryName}
            data={countryData}
            labels={countriesCategories}
            maxValue={20}
          />
        </NbCardBody>
      </NbCard>
    </ngx-country-orders>
  );
}
