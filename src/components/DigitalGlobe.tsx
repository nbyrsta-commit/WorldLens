
import { useEffect, useRef } from "react";
import { DreamGlobe } from "../lib/dream-globe/index.js";

type DreamGlobeWithControls = DreamGlobe & {
  controls: {
    minDistance: number;
    maxDistance: number;
    targetSpherical: {
      radius: number;
    };
  };
};

export default function DigitalGlobe() {
  const globeContainer = useRef<HTMLDivElement | null>(null);
  const globeRef = useRef<DreamGlobeWithControls | null>(null);

  useEffect(() => {
    const container = globeContainer.current;
    if (!container) return;

    let globe: DreamGlobe | null = null;

    try {
      globe = new DreamGlobe(container, {
        autoRotate: true,
        maxPixelRatio: 2,
        markerColor: 0x7ce4ff,
        arcColor: 0x7ce4ff,
      });

      globeRef.current = globe as DreamGlobeWithControls;
      console.log("DREAM GLOBE READY");
    } catch (error) {
      console.error("DREAM GLOBE ERROR:", error);
    }

    return () => {
      globe?.dispose();
      globeRef.current = null;
    };
  }, []);

  const zoom = (direction: number) => {
    const controls = globeRef.current?.controls;
    if (!controls) return;

    const next = controls.targetSpherical.radius + direction * 0.35;

    controls.targetSpherical.radius = Math.max(
      controls.minDistance,
      Math.min(controls.maxDistance, next)
    );
  };

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: "520px",
        overflow: "hidden",
        background: "#010817",
      }}
    >
      <div
        ref={globeContainer}
        style={{
          position: "absolute",
          inset: 0,
        }}
      />

      <div style={controlGroupStyle}>
        <button
          type="button"
          onClick={() => zoom(-1)}
          aria-label="Zoom in"
          style={buttonStyle}
        >
          +
        </button>

        <button
          type="button"
          onClick={() => zoom(1)}
          aria-label="Zoom out"
          style={buttonStyle}
        >
          −
        </button>
      </div>

      <div style={hintStyle}>
        Drag • Zoom • Explore
      </div>
    </div>
  );
}

const controlGroupStyle: React.CSSProperties = {
  position: "absolute",
  right: "20px",
  bottom: "54px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  zIndex: 10,
};

const buttonStyle: React.CSSProperties = {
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

const hintStyle: React.CSSProperties = {
  position: "absolute",
  left: "20px",
  bottom: "22px",
  zIndex: 10,
  color: "rgba(180, 220, 235, 0.75)",
  fontSize: "12px",
  letterSpacing: "1px",
  pointerEvents: "none",
};
