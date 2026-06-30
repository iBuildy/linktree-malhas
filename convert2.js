import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const sourceDir = path.join(process.cwd(), '..'); // d:\Downloads\Malhas Irma\malhas_codigo
const targetDir = path.join(process.cwd(), 'public', 'images'); // public/images

// Create dir if missing
if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
}

// These are the 6 files we actually use in the carousel
const activeFiles = [
    'IMG_4448.JPG',
    'IMG_4443.JPG',
    'IMG_4469.JPG',
    'IMG_4357.JPG',
    'IMG_4201.JPG',
    'IMG_4364.JPG'
];

async function processImages() {
    for (const file of activeFiles) {
        console.log(`Resizing and Converting ${file}...`);
        const inputPath = path.join(sourceDir, file);
        const outputPath = path.join(targetDir, file.replace(/\.jpg$/i, '.webp'));

        if (fs.existsSync(inputPath)) {
            await sharp(inputPath)
                .resize({ width: 700 }) // Auto height, keeps aspect ratio. Great size for retina mobile.
                .webp({ quality: 80, effort: 6 }) // better compression
                .toFile(outputPath);

            console.log(`Finished ${file.replace(/\.jpg$/i, '.webp')}!`);
        } else {
            console.log(`Skipped ${file} - source not found.`);
        }
    }
}

processImages().catch(err => {
    console.error(err);
    process.exit(1);
});
