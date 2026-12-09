const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'frontend/src');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir(srcDir, function(filePath) {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;

    // Remove noise svg lines
    content = content.replace(/.*bg-\[url\('https:\/\/grainy-gradients\.vercel\.app\/noise\.svg'\)\].*\n?/g, '');
    
    // Remove absolute glowing blur blobs
    content = content.replace(/.*blur-\[\d+px\].*mix-blend-(screen|multiply|overlay).*\n?/g, '');
    content = content.replace(/.*blur-\[\d+px\].*opacity-\d+.*\n?/g, ''); // catch remaining

    // Convert bg-clip-text gradients to solid text colors
    content = content.replace(/text-transparent bg-clip-text bg-gradient-to-[a-z]+ from-[a-z]+-\d+ (via-[a-z]+-\d+ )?to-[a-z]+-\d+/g, 'text-blue-600');
    // More generic replacement for bg-clip-text
    content = content.replace(/text-transparent bg-clip-text bg-gradient-to-[a-z]+/g, 'text-blue-600');
    // Remove generic "from-X to-Y" classes that might remain without bg-clip-text
    content = content.replace(/from-[a-z]+-\d+ to-[a-z]+-\d+/g, '');

    // Cleanup some double spaces or lingering classes
    content = content.replace(/text-blue-600\s+text-blue-600/g, 'text-blue-600');

    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Cleaned up: ' + filePath);
    }
  }
});
console.log('UI Refinement Script Complete');
