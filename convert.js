import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const dir = path.join(process.cwd(), 'public', 'images');
const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.jpg'));

async function processImages() {
    for (const file of files) {
        console.log(`Converting ${file}...`);
        const inputPath = path.join(dir, file);
        const outputPath = path.join(dir, file.replace(/\.jpg$/i, '.webp'));

        await sharp(inputPath)
            .webp({ quality: 80 })
            .toFile(outputPath);

        console.log(`Finished ${file.replace(/\.jpg$/i, '.webp')}!`);

        // Remove the original JPG to save space
        fs.unlinkSync(inputPath);
    }
}

processImages().catch(err => {
    console.error(err);
    process.exit(1);
});
