import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

type Illustration = {
  id: string;
  imageWidth?: number;
  imageHeight?: number;
  variations: { large: string };
};

const [width, height, url] = [Number(process.argv[2]), Number(process.argv[3]), process.argv[4]];
if (!(width > 0 && height > 0 && url)) {
  throw new Error('Expected width, height, and image URL');
}

const dataFile = fileURLToPath(new URL('../content/illustrations/data.json', import.meta.url));
const data = JSON.parse(readFileSync(dataFile, 'utf8')) as Illustration[];
const item = data.find((illustration) => illustration.variations.large === url);

if (!item) {
  const name = url.split('/').at(-2)!;
  console.log('No matching entry in data.json. Add this one and fill in the colours:');
  console.log(
    JSON.stringify(
      {
        id: name.replaceAll('_', '-'),
        title: name.replaceAll(/[_-]/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
        dominantColor: '#000000',
        palette: [],
        imageWidth: width,
        imageHeight: height,
        variations: { large: url, thumbnail: url },
      },
      null,
      2
    )
  );
  process.exit(0);
}

item.imageWidth = width;
item.imageHeight = height;

writeFileSync(dataFile, JSON.stringify(data, null, 2) + '\n');
console.log(`${item.id}: ${width}x${height}`);
