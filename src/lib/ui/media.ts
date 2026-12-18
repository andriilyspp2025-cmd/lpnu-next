export interface PictureSources {
  avif: string;
  webp: string;
  fallback: string;
}

export function imageSources(src: string): PictureSources {
  const stem = src.replace(/\.(jpe?g|png)$/i, '');
  return {
    avif: `${stem}.avif`,
    webp: `${stem}.webp`,
    fallback: src
  };
}
