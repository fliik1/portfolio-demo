import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { PNG } from 'pngjs';

const cards = new Map(process.argv.slice(2).map((value) => {
  const separator = value.indexOf('=');
  if (separator < 1) throw new Error(`Expected brand=source.png, got: ${value}`);
  return [value.slice(0, separator), value.slice(separator + 1)];
}));

if (cards.size !== 5) throw new Error('Provide exactly five brand=source.png arguments.');
const outputDirectory = path.resolve('public/business-cards');
await mkdir(outputDirectory, { recursive: true });

function isCheckerPixel(data, pixel) {
  const offset = pixel * 4;
  const red = data[offset];
  const green = data[offset + 1];
  const blue = data[offset + 2];
  return Math.min(red, green, blue) >= 210 && Math.max(red, green, blue) - Math.min(red, green, blue) <= 14;
}

function removeOuterCheckerboard(image) {
  const { width, height, data } = image;
  const visited = new Uint8Array(width * height);
  const queue = new Int32Array(width * height);
  let tail = 0;
  const enqueue = (pixel) => {
    if (!visited[pixel] && isCheckerPixel(data, pixel)) {
      visited[pixel] = 1;
      queue[tail++] = pixel;
    }
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x);
    enqueue((height - 1) * width + x);
  }
  for (let y = 0; y < height; y += 1) {
    enqueue(y * width);
    enqueue(y * width + width - 1);
  }

  for (let head = 0; head < tail; head += 1) {
    const pixel = queue[head];
    const x = pixel % width;
    const y = Math.floor(pixel / width);
    if (x > 0) enqueue(pixel - 1);
    if (x + 1 < width) enqueue(pixel + 1);
    if (y > 0) enqueue(pixel - width);
    if (y + 1 < height) enqueue(pixel + width);
  }

  for (let index = 0; index < tail; index += 1) data[queue[index] * 4 + 3] = 0;
}

function cropHalf(image, startX, endX) {
  const activeColumn = new Uint8Array(endX - startX);
  const activeRow = new Uint8Array(image.height);
  for (let y = 0; y < image.height; y += 1) {
    let rowCount = 0;
    for (let x = startX; x < endX; x += 1) {
      if (image.data[(y * image.width + x) * 4 + 3] > 200) {
        rowCount += 1;
        activeColumn[x - startX] += 1;
      }
    }
    activeRow[y] = rowCount > 100 ? 1 : 0;
  }
  const leftOffset = activeColumn.findIndex(count => count > 100);
  const rightOffset = activeColumn.findLastIndex(count => count > 100);
  const top = activeRow.findIndex(Boolean);
  const bottom = activeRow.findLastIndex(Boolean);
  if (rightOffset < leftOffset || bottom < top) throw new Error('No card pixels found in one half of the source image.');
  const padding = 6;
  const left = Math.max(startX, startX + leftOffset - padding);
  const right = Math.min(endX - 1, startX + rightOffset + padding);
  const cropTop = Math.max(0, top - padding);
  const cropBottom = Math.min(image.height - 1, bottom + padding);

  const card = new PNG({ width: right - left + 1, height: cropBottom - cropTop + 1 });
  for (let y = cropTop; y <= cropBottom; y += 1) {
    const sourceStart = (y * image.width + left) * 4;
    const sourceEnd = sourceStart + card.width * 4;
    image.data.copy(card.data, (y - cropTop) * card.width * 4, sourceStart, sourceEnd);
  }
  return card;
}

for (const [brand, source] of cards) {
  const image = PNG.sync.read(await readFile(source));
  removeOuterCheckerboard(image);
  const middle = Math.floor(image.width / 2);
  const front = cropHalf(image, 0, middle);
  const back = cropHalf(image, middle, image.width);
  await Promise.all([
    writeFile(path.join(outputDirectory, `${brand}-front.png`), PNG.sync.write(front)),
    writeFile(path.join(outputDirectory, `${brand}-back.png`), PNG.sync.write(back)),
  ]);
  console.log(`${brand}: ${front.width}×${front.height} + ${back.width}×${back.height}`);
}
