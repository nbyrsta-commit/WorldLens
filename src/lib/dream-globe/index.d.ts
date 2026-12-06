
export class DreamGlobe {
  controls: {
  autoRotate: boolean;
  minDistance: number;
  maxDistance: number;
  targetSpherical: {
    radius: number;
  };
};
  constructor(
    container: HTMLElement,
    options?: {
      textureUrl?: string;
      autoRotate?: boolean;
      markerColor?: number;
      arcColor?: number;
      maxPixelRatio?: number;
    }
  );

  setTexture(url: string): void;
  flyTo(lat: number, lng: number, options?: object): void;
  autoRotate: boolean;
  dispose(): void;
}
