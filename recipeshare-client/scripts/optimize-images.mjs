import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const imageDirectory = path.resolve("public/images");

const images = [
  "hero-food.png",
  "category-breakfast.png",
  "category-dinner.png",
  "category-vegan.png",
  "category-dessert.png",
  "community-cooking.png",
];

async function optimizeImages() {
  console.log("\nRecipeShare image optimization\n");

  for (const filename of images) {
    const inputPath = path.join(imageDirectory, filename);
    const outputPath = path.join(
      imageDirectory,
      filename.replace(/\.png$/i, ".webp"),
    );

    try {
      const originalStats = await fs.stat(inputPath);

      await sharp(inputPath)
        .webp({ quality: 82, effort: 5 })
        .toFile(outputPath);

      const optimizedStats = await fs.stat(outputPath);

      const originalKB = originalStats.size / 1024;
      const optimizedKB = optimizedStats.size / 1024;
      const reduction = (1 - optimizedStats.size / originalStats.size) * 100;

      console.log(`${filename}`);
      console.log(`Original:  ${originalKB.toFixed(2)} KB`);
      console.log(`Optimized: ${optimizedKB.toFixed(2)} KB`);
      console.log(`Reduction: ${reduction.toFixed(1)}%\n`);
    } catch (error) {
      console.error(`Failed to optimize ${filename}:`, error.message);
    }
  }
}

optimizeImages();
