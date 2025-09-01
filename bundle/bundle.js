// bundle/bundle.js
const fs = require('fs');
const path = require('path');

async function bundleMfe() {
  console.log('🚀 Starting MFE bundling and cleanup process...');

  const sourcePath = path.join(__dirname, '../dist/mfe1/browser'); // Where 'ng build' puts files
  const outputPath = path.join(__dirname, '../dist/mfe1'); // Where we want the final bundles
  const outputJsFile = path.join(outputPath, 'bundle.js');
  const outputCssFile = path.join(outputPath, 'bundle.css');

  try {
    // 1. Check if the source directory exists
    if (!fs.existsSync(sourcePath)) {
      console.error(`❌ Error: Build directory not found at ${sourcePath}`);
      console.error('Please run "ng build" first.');
      process.exit(1);
    }

    // 2. Bundle JavaScript files
    const jsFiles = ['main.js'];
    console.log('Concatenating JavaScript files...');
    const jsContent = jsFiles
      .map(file => {
        const filePath = path.join(sourcePath, file);
        if (!fs.existsSync(filePath)) {
          console.warn(`  🟡 Warning: JS file not found, skipping: ${file}`);
          return '';
        }
        console.log(`  + Adding ${file}`);
        return fs.readFileSync(filePath, 'utf-8');
      })
      .join(';\n'); // Add a semicolon between files for safety

    fs.writeFileSync(outputJsFile, jsContent);
    console.log(`✅ Successfully created bundle.js in ${outputPath}`);

    // 3. Bundle CSS files
    const cssFiles = ['styles.css'];
    console.log('Concatenating CSS files...');
    const cssContent = cssFiles
      .map(file => {
        const filePath = path.join(sourcePath, file);
        if (!fs.existsSync(filePath)) {
          console.warn(`  🟡 Warning: CSS file not found, skipping: ${file}`);
          return '';
        }
        console.log(`  + Adding ${file}`);
        return fs.readFileSync(filePath, 'utf-8');
      })
      .join('\n');

    fs.writeFileSync(outputCssFile, cssContent);
    console.log(`✅ Successfully created bundle.css in ${outputPath}`);

    // 4. Clean up the source directory
    console.log('\n🧹 Cleaning up intermediate build files...');
    fs.rmSync(sourcePath, { recursive: true, force: true });
    console.log(`  - Removed intermediate directory: ${path.basename(sourcePath)}`);

    console.log('\n✨ MFE bundling and cleanup complete!');
  } catch (error) {
    console.error('❌ An error occurred during bundling:');
    console.error(error);
    process.exit(1); // Exit with an error code
  }
}

bundleMfe();
