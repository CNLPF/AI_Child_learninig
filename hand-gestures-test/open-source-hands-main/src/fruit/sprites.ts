import type { FruitSound } from './audio';

const sources = import.meta.glob<string>('./assets/fruits/*-whole.webp', {
  eager: true,
  import: 'default',
  query: '?url',
});

const sprites = new Map<string, HTMLImageElement>();
for (const [path, source] of Object.entries(sources)) {
  const image = new Image();
  image.src = source;
  sprites.set(path, image);
}

export function drawFruitSprite(context: CanvasRenderingContext2D, fruit: FruitSound, radius: number): boolean {
  const image = sprites.get(`./assets/fruits/${fruit}-whole.webp`);
  if (!image?.complete || !image.naturalWidth) return false;
  const scale = radius * 2.08 / Math.max(image.naturalWidth, image.naturalHeight);
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;
  context.drawImage(image, -width / 2, -height / 2, width, height);
  return true;
}
