declare module 'astro:assets' {
  // Minimal typings for the virtual `astro:assets` module.
  // Expand as needed based on usage (getImage, ImageMetadata, etc.).
  export type ImageMetadata = {
    src: string;
    width?: number;
    height?: number;
    format?: string;
  };

  export function getImage(src: string, options?: any): Promise<ImageMetadata>;

  const _default: {
    getImage: typeof getImage;
  };

  export default _default;
}
