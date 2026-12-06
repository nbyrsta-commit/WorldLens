
import { useEffect, useRef, useState } from "react";
import DigitalGlobe from "./DigitalGlobe";
import * as maplibregl from "maplibre-gl";
import type { Map as MapLibreMap } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

import { countries, type Country } from "../data/countries";

type WorldMapProps = {
  selectedCountry: Country | null;
  onCountrySelect: (country: Country) => void;
};

type GlobeMode = "political" | "digital" | "satellite";

const GEOJSON_URL =
  "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";

const SOURCE = "countries";
const FILL = "country-fill";
const BORDER = "country-border";
const HOVER = "country-hover";
const CAPITALS = "country-capitals";

const SATELLITE_SOURCE = "satellite-imagery";
const SATELLITE_LAYER = "satellite-layer";

const SATELLITE_URL =
  "https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}";
/*
 * Update globe appearance
 */

function createDigitalNetwork() {
  const lines: any[] = [];
  const points: any[] = [];

  const rows = 25;
  const cols = 60;

  const grid: [number, number][][] = [];

  for (let row = 0; row < rows; row++) {
    const currentRow: [number, number][] = [];

    for (let col = 0; col < cols; col++) {
      const lng =
        -177 + col * 6 + (row % 2) * 3;

      const lat = -72 + row * 6;

      const point: [number, number] = [
        lng,
        lat,
      ];

      currentRow.push(point);

      points.push({
        type: "Feature",
        properties: {},
        geometry: {
          type: "Point",
          coordinates: point,
        },
      });
    }

    grid.push(currentRow);
  }

  for (let row = 0; row < rows - 1; row++) {
    for (let col = 0; col < cols - 1; col++) {
      const a = grid[row][col];
      const b = grid[row][col + 1];
      const c = grid[row + 1][col];
      const d = grid[row + 1][col + 1];

      const triangles = [
        [a, b],
        [a, c],
        [b, c],
        [b, d],
        [c, d],
      ];

      triangles.forEach(([start, end]) => {
        lines.push({
          type: "Feature",
          properties: {},
          geometry: {
            type: "LineString",
            coordinates: [start, end],
          },
        });
      });
    }
  }

  return {
    lines: {
      type: "FeatureCollection" as const,
      features: lines,
    },
    points: {
      type: "FeatureCollection" as const,
      features: points,
    },
  };
}

function applyVisualMode(
  map: MapLibreMap,
  mode: GlobeMode,
  selected: Country | null
) {
  if (!map.getLayer(FILL)) return;

  const isDigital = mode === "digital";
  const isSatellite = mode === "satellite";

  // Show the digital network only in Digital mode.
  const digitalLayers = [
    "digital-network-glow",
    "digital-network-layer",
    "digital-points-glow",
    "digital-points-core",
  ];

  digitalLayers.forEach((layerId) => {
    if (map.getLayer(layerId)) {
      map.setLayoutProperty(
        layerId,
        "visibility",
        isDigital ? "visible" : "none"
      );
    }
  });

  // Satellite imagery
  if (map.getLayer(SATELLITE_LAYER)) {
    map.setLayoutProperty(
      SATELLITE_LAYER,
      "visibility",
      isSatellite ? "visible" : "none"
    );

    map.setPaintProperty(
      SATELLITE_LAYER,
      "raster-opacity",
      isSatellite ? 1 : 0
    );
  }

  // OSM base map
  if (map.getLayer("osm-base")) {
    map.setPaintProperty(
      "osm-base",
      "raster-opacity",
      isSatellite ? 0 : isDigital ? 0.12 : 1
    );
  }

  // Country colors
  map.setPaintProperty(FILL, "fill-color", [
    "case",
    [
      "==",
      ["get", "ISO3166-1-Alpha-3"],
      selected?.iso3 ?? "",
    ],
    "#16e6dc",
    isDigital
      ? "#062b43"
      : isSatellite
        ? "#ffffff"
        : [
            "match",
            ["get", "ISO3166-1-Alpha-3"],
            "IRN", "#b78d68",
            "USA", "#607d9b",
            "FRA", "#8a9bba",
            "JPN", "#bd8790",
            "#315d78"
          ],
  ]);

  map.setPaintProperty(
    FILL,
    "fill-opacity",
    isDigital ? 0.35 : isSatellite ? 0.12 : 0.72
  );

  // Country borders
  if (map.getLayer(BORDER)) {
    map.setPaintProperty(
      BORDER,
      "line-color",
      isDigital
        ? "#19eaff"
        : isSatellite
          ? "#ffffff"
          : "#91d7e8"
    );

    map.setPaintProperty(
      BORDER,
      "line-width",
      isDigital ? 1.5 : isSatellite ? 0.7 : 1
    );

    map.setPaintProperty(
      BORDER,
      "line-opacity",
      isDigital ? 1 : 0.85
    );
  }

  // Capital markers
  if (map.getLayer("capital-circles")) {
    map.setPaintProperty(
      "capital-circles",
      "circle-color",
      isDigital ? "#20edff" : ["get", "color"]
    );

    map.setPaintProperty(
      "capital-circles",
      "circle-radius",
      isDigital ? 4.5 : 3
    );

    map.setPaintProperty(
      "capital-circles",
      "circle-blur",
      isDigital ? 0.5 : 0
    );
  }

  // Capital labels
  if (map.getLayer("capital-labels")) {
    map.setPaintProperty(
      "capital-labels",
      "text-color",
      isDigital ? "#8ffaff" : "#ffffff"
    );
  }

  // Background
  const backgroundColor = isDigital
    ? "#010817"
    : "#07141f";

  const backgroundLayers =
    map.getStyle().layers?.filter(
      (layer) => layer.type === "background"
    ) ?? [];

  backgroundLayers.forEach((layer) => {
    map.setPaintProperty(
      layer.id,
      "background-color",
      backgroundColor
    );
  });
}


export default function WorldMap({
  selectedCountry,
  onCountrySelect,
}: WorldMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const mapRef = useRef<MapLibreMap | null>(null);

  const selectedRef = useRef(selectedCountry);

  const callbackRef = useRef(onCountrySelect);

  const modeRef = useRef<GlobeMode>("political");

  const flagRef = useRef<maplibregl.Marker | null>(null);

  const [mode, setMode] =
    useState<GlobeMode>("political");
    const zoomMapIn = () => {
  mapRef.current?.zoomIn({ duration: 250 });
};

const zoomMapOut = () => {
  mapRef.current?.zoomOut({ duration: 250 });
};

  /*
   * Keep latest selected country.
   */
  useEffect(() => {
    selectedRef.current = selectedCountry;

    const map = mapRef.current;

    if (!map || !map.isStyleLoaded()) return;

    applyVisualMode(
      map,
      modeRef.current,
      selectedCountry
    );
  }, [selectedCountry]);

  /*
   * Keep latest callback.
   */
  useEffect(() => {
    callbackRef.current = onCountrySelect;
  }, [onCountrySelect]);

  /*
   * Change globe mode.
   */
 useEffect(() => {
  modeRef.current = mode;

  const map = mapRef.current;

  if (!map) return;

  const applyMode = () => {
    if (!map.getLayer(FILL)) return;

    applyVisualMode(
      map,
      mode,
      selectedRef.current
    );
  };

  if (map.getLayer(FILL)) {
    applyMode();
  } else {
    map.once("load", applyMode);
  }
}, [mode]);
  /*
   * Initialize map.
   */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,

style: {
  version: 8,

  sources: {
    osm: {
      type: "raster",
      tiles: [
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    },
  },

  layers: [
    {
      id: "background",
      type: "background",
      paint: {
        "background-color": "#07141f",
      },
    },
    {
      id: "osm-base",
      type: "raster",
      source: "osm",
      paint: {
        "raster-opacity": 1,
      },
    },
  ],
},
      center: [15, 25],

      zoom: 1.5,

      minZoom: 1,

      maxZoom: 18,

      attributionControl: false,

      renderWorldCopies: false,

      dragRotate: true,

      pitchWithRotate: true,
    });

    mapRef.current = map;

  
    // Satellite attribution.
    map.addControl(
      new maplibregl.AttributionControl({
        compact: true,
      }),
      "bottom-left"
    );

    map.on("error", (event) => {
      console.error("MAP ERROR:", event.error);
    });

    map.on("load", () => {
      // Enable 3D globe projection.
    try {
  map.setProjection({
    type: "globe",
  });
} catch (error) {
  console.error("GLOBE PROJECTION ERROR:", error);
}
applyVisualMode(
  map,
  modeRef.current,
  selectedRef.current
);

      /*
       * Country boundaries.
       */
      map.addSource(SOURCE, {
        type: "geojson",
        data: GEOJSON_URL,
      });

      map.addLayer({
        id: FILL,
        type: "fill",
        source: SOURCE,
        paint: {
          "fill-color": "#153b59",
          "fill-opacity": 0.65,
        },
      });

      map.addLayer({
        id: BORDER,
        type: "line",
        source: SOURCE,
        paint: {
          "line-color": "#5edee8",
          "line-width": 0.7,
          "line-opacity": 0.8,
        },
      });

      map.addLayer({
        id: HOVER,
        type: "line",
        source: SOURCE,
        filter: [
          "==",
          ["get", "ISO3166-1-Alpha-3"],
          "",
        ],
        paint: {
          "line-color": "#fff0a6",
          "line-width": 3,
        },
      });

    // Digital network
const digitalNetwork = createDigitalNetwork();

map.addSource("digital-network-lines", {
  type: "geojson",
  data: digitalNetwork.lines,
});

map.addSource("digital-network-points", {
  type: "geojson",
  data: digitalNetwork.points,
});

// Network glow
map.addLayer({
  id: "digital-network-glow",
  type: "line",
  source: "digital-network-lines",
  layout: {
    visibility: "none",
  },
  paint: {
    "line-color": "#00cfff",
    "line-width": 3,
    "line-opacity": 0.25,
    "line-blur": 2,
  },
});

// Sharp network lines
map.addLayer({
  id: "digital-network-layer",
  type: "line",
  source: "digital-network-lines",
  layout: {
    visibility: "none",
  },
  paint: {
    "line-color": "#32dfff",
    "line-width": 0.7,
    "line-opacity": 0.8,
  },
});

// Glowing points
map.addLayer({
  id: "digital-points-glow",
  type: "circle",
  source: "digital-network-points",
  layout: {
    visibility: "none",
  },
  paint: {
    "circle-radius": 3,
    "circle-color": "#00cfff",
    "circle-blur": 1,
    "circle-opacity": 0.5,
  },
});

// Bright point centers
map.addLayer({
  id: "digital-points-core",
  type: "circle",
  source: "digital-network-points",
  layout: {
    visibility: "none",
  },
  paint: {
    "circle-radius": 1.2,
    "circle-color": "#d5ffff",
    "circle-opacity": 1,
  },
});
      /*
       * Satellite imagery.
       */
     map.addSource(SATELLITE_SOURCE, {
  type: "raster",
  tiles: [SATELLITE_URL],
  tileSize: 256,
  attribution:
    "Tiles © Esri — Source: Esri, Maxar, Earthstar Geographics",
});
    

   map.addLayer(
  {
    id: SATELLITE_LAYER,
    type: "raster",
    source: SATELLITE_SOURCE,
    layout: {
      visibility: "none",
    },
    paint: {
      "raster-opacity": 1,
    },
  },
  FILL
);
      /*
       * Capital locations.
       */
      map.addSource(CAPITALS, {
        type: "geojson",

        data: {
          type: "FeatureCollection",

          features: countries.map((country) => ({
            type: "Feature" as const,

            geometry: {
              type: "Point" as const,

              coordinates: [
                country.lng,
                country.lat,
              ],
            },

            properties: {
              iso3: country.iso3,
              name: country.name,
              flag: country.flag,
              color: country.color,
            },
          })),
        },
      });

      map.addLayer({
        id: "capital-circles",
        type: "circle",
        source: CAPITALS,

        paint: {
          "circle-radius": 3,
          "circle-color": ["get", "color"],
          "circle-stroke-color": "#ffffff",
          "circle-stroke-width": 1,
        },
      });

      map.addLayer({
        id: "capital-labels",
        type: "symbol",
        source: CAPITALS,

        layout: {
          "text-field": ["get", "name"],
          "text-size": 10,
          "text-offset": [0, 1],
          "text-anchor": "top",
        },

        paint: {
          "text-color": "#ffffff",
          "text-halo-color": "#07101d",
          "text-halo-width": 1.5,
        },
      });

      /*
       * Hover countries.
       */
      map.on("mousemove", FILL, (event) => {
        const feature = event.features?.[0];

        const iso3 =
          feature?.properties?.["ISO3166-1-Alpha-3"];

        if (typeof iso3 !== "string") return;

        map.getCanvas().style.cursor = "pointer";

        map.setFilter(HOVER, [
          "==",
          ["get", "ISO3166-1-Alpha-3"],
          iso3,
        ]);
        const country = countries.find(
          (item) => item.iso3 === iso3
        );

        if (!country) return;

        flagRef.current?.remove();

        const element = document.createElement("div");

        element.textContent = country.flag;

        element.style.fontSize = "30px";

        element.style.lineHeight = "1";

        element.style.pointerEvents = "none";

        element.style.filter =
          "drop-shadow(0 2px 5px rgba(0,0,0,0.7))";

        flagRef.current = new maplibregl.Marker({
          element,
          anchor: "center",
        })
          .setLngLat([
            country.lng,
            country.lat,
          ])
          .addTo(map);
      });

      map.on("mouseleave", FILL, () => {
        map.getCanvas().style.cursor = "";

        map.setFilter(HOVER, [
          "==",
          ["get", "ISO3166-1-Alpha-3"],
          "",
        ]);

        flagRef.current?.remove();

        flagRef.current = null;
      });

      /*
       * Select country.
       */
      const handleCountryClick = (iso3: string) => {
        const country = countries.find(
          (item) => item.iso3 === iso3
        );

        if (!country) return;

        callbackRef.current(country);

        map.flyTo({
          center: [
            country.lng,
            country.lat,
          ],

          zoom: 3.2,

          duration: 1200,
        });
      };

      map.on("click", FILL, (event) => {
        const iso3 =
          event.features?.[0]?.properties?.[
            "ISO3166-1-Alpha-3"
          ];

        if (typeof iso3 !== "string") return;

        handleCountryClick(iso3);
      });

      map.on("click", "capital-circles", (event) => {
        const iso3 =
          event.features?.[0]?.properties?.iso3;

        if (typeof iso3 !== "string") return;

        handleCountryClick(iso3);
      });

      // Apply current visual mode after initialization.
      applyVisualMode(
        map,
        modeRef.current,
        selectedRef.current
      );
    });
   

    return () => {
      flagRef.current?.remove();

      flagRef.current = null;

      map.remove();

      mapRef.current = null;
    };
  }, []);

  /*
   * Globe mode buttons.
   */
  const modes: {
    id: GlobeMode;
    label: string;
    icon: string;
  }[] = [
    {
      id: "political",
      label: "Political",
      icon: "🌐",
    },
    {
      id: "digital",
      label: "Digital",
      icon: "✨",
    },
    {
      id: "satellite",
      label: "Satellite",
      icon: "🛰️",
    },
  ];

  return (
    <div
      className="world-map-shell"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "520px",
      }}
    >
      {/* Globe mode selector */}
      <div
        className="globe-mode-selector"
        style={{
          position: "absolute",
          top: "14px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
          display: "flex",
          gap: "6px",
          padding: "6px",
          borderRadius: "14px",
          background: "rgba(5, 17, 29, 0.88)",
          border: "1px solid rgba(94, 222, 232, 0.2)",
          backdropFilter: "blur(14px)",
          maxWidth: "calc(100% - 20px)",
        }}
      >
        {modes.map((item) => {
          const active = mode === item.id;

          return (
            <button
              key={item.id}
              type="button"
onClick={() => setMode(item.id)}
              aria-pressed={active}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "9px 12px",
                border: "none",
                borderRadius: "9px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                background: active
                  ? "#16aeb5"
                  : "transparent",
                color: active
                  ? "#ffffff"
                  : "#b8d0dc",
                fontSize: "12px",
                fontWeight: 600,
                transition: "all 0.2s ease",
              }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>


{mode !== "digital" && (
  <>
    <div
      style={{
        position: "absolute",
        right: "20px",
        bottom: "54px",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 20,
      }}
    >
      <button
        type="button"
        onClick={zoomMapIn}
        aria-label="Zoom in"
        style={globeControlButton}
      >
        +
      </button>

      <button
        type="button"
        onClick={zoomMapOut}
        aria-label="Zoom out"
        style={globeControlButton}
      >
        −
      </button>
    </div>

    <div
      style={{
        position: "absolute",
        left: "20px",
        bottom: "22px",
        zIndex: 20,
        color: "rgba(180, 220, 235, 0.75)",
        fontSize: "12px",
        letterSpacing: "1px",
        pointerEvents: "none",
      }}
    >
      Drag • Zoom • Explore
    </div>
  </>
)}


      {/* Interactive globe */}
{mode === "digital" ? (
  <div
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "520px",
      minHeight: "520px",
    }}
  >
    <DigitalGlobe />
  </div>
) : (
  <div
    ref={containerRef}
    className="world-map-container"
    aria-label="Interactive 3D world globe"
  />
)}     </div>
  );
}

const globeControlButton: React.CSSProperties = {
  width: "54px",
  height: "54px",
  borderRadius: "16px",
  border: "1px solid rgba(94, 222, 232, 0.65)",
  background: "rgba(3, 18, 38, 0.9)",
  color: "#7ce4ff",
  fontSize: "27px",
  fontWeight: 600,
  cursor: "pointer",
  backdropFilter: "blur(10px)",
};

[{
	"resource": "/c:/Users/Home/Desktop/MyProject/Frontend/src/components/WorldMap.tsx",
	"owner": "typescript",
	"code": "2304",
	"severity": 8,
	"message": "Cannot find name 'width'.",
	"source": "ts",
	"startLineNumber": 860,
	"startColumn": 3,
	"endLineNumber": 860,
	"endColumn": 8,
	"modelVersionId": 17,
	"origin": "extHost1"
},{
	"resource": "/c:/Users/Home/Desktop/MyProject/Frontend/src/components/WorldMap.tsx",
	"owner": "typescript",
	"code": "1005",
	"severity": 8,
	"message": "'}' expected.",
	"source": "ts",
	"startLineNumber": 860,
	"startColumn": 8,
	"endLineNumber": 860,
	"endColumn": 9,
	"modelVersionId": 17,
	"origin": "extHost1"
},{
	"resource": "/c:/Users/Home/Desktop/MyProject/Frontend/src/components/WorldMap.tsx",
	"owner": "typescript",
	"code": "1381",
	"severity": 8,
	"message": "Unexpected token. Did you mean `{'}'}` or `&rbrace;`?",
	"source": "ts",
	"startLineNumber": 870,
	"startColumn": 1,
	"endLineNumber": 870,
	"endColumn": 2,
	"modelVersionId": 17,
	"origin": "extHost1"
},{
	"resource": "/c:/Users/Home/Desktop/MyProject/Frontend/src/components/WorldMap.tsx",
	"owner": "typescript",
	"code": "6133",
	"severity": 4,
	"message": "'zoomMapIn' is declared but its value is never read.",
	"source": "ts",
	"startLineNumber": 288,
	"startColumn": 11,
	"endLineNumber": 288,
	"endColumn": 20,
	"modelVersionId": 17,
	"tags": [
		1
	],
	"origin": "extHost1"
},{
	"resource": "/c:/Users/Home/Desktop/MyProject/Frontend/src/components/WorldMap.tsx",
	"owner": "typescript",
	"code": "6133",
	"severity": 4,
	"message": "'zoomMapOut' is declared but its value is never read.",
	"source": "ts",
	"startLineNumber": 292,
	"startColumn": 7,
	"endLineNumber": 292,
	"endColumn": 17,
	"modelVersionId": 17,
	"tags": [
		1
	],
	"origin": "extHost1"
}]
