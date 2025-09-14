const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Function to inject console capture script into HTML files
function injectConsoleCapture() {
  const buildDir = path.join(process.cwd(), '.next');
  const outDir = path.join(process.cwd(), 'out');
  
  // Determine which directory to use
  let targetDir = buildDir;
  if (fs.existsSync(outDir)) {
    targetDir = outDir;
  }
  
  if (!fs.existsSync(targetDir)) {
    console.log('Build directory not found, skipping console capture injection');
    return;
  }
  
  // Find all HTML files
  const htmlFiles = glob.sync('**/*.html', { cwd: targetDir });
  
  if (htmlFiles.length === 0) {
    console.log('No HTML files found, skipping console capture injection');
    return;
  }
  
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  let injectedCount = 0;
  
  htmlFiles.forEach(file => {
    const filePath = path.join(targetDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Check if script is already injected
    if (content.includes('dashboard-console-capture.js')) {
      return;
    }
    
    // Inject script tag before closing head tag or at the beginning of body
    if (content.includes('</head>')) {
      content = content.replace('</head>', `  ${scriptTag}\n</head>`);
      injectedCount++;
    } else if (content.includes('<body>')) {
      content = content.replace('<body>', `<body>\n  ${scriptTag}`);
      injectedCount++;
    }
    
    // Write back to file
    fs.writeFileSync(filePath, content);
  });
  
  console.log(`Console capture script injected into ${injectedCount} HTML files`);
}

// Run the injection
injectConsoleCapture();