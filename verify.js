// Simple Node.js verification script
// Run with: node verify.js

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Greeting App Structure...\n');

const requiredFiles = [
  'index.html',
  'styles.css',
  'script.js',
  'tests.html',
  'README.md'
];

let allPassed = true;

// Check required files
console.log('📁 Checking required files:');
requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(__dirname, file));
  const status = exists ? '✅' : '❌';
  console.log(`  ${status} ${file}`);
  if (!exists) allPassed = false;
});

// Check HTML structure
console.log('\n📄 Checking HTML structure:');
try {
  const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
  
  const checks = [
    { name: 'Glass container', pattern: /class="glass-container"/, pass: html.includes('glass-container') },
    { name: 'Form element', pattern: /id="greet-form"/, pass: html.includes('greet-form') },
    { name: 'Name input', pattern: /id="name-input"/, pass: html.includes('name-input') },
    { name: 'Greet button', pattern: /id="greet-btn"/, pass: html.includes('greet-btn') },
    { name: 'Greeting message', pattern: /id="greeting-message"/, pass: html.includes('greeting-message') },
    { name: 'Animation container', pattern: /id="animation-container"/, pass: html.includes('animation-container') },
    { name: 'CSS link', pattern: /href="styles.css"/, pass: html.includes('styles.css') },
    { name: 'JS script', pattern: /src="script.js"/, pass: html.includes('script.js') }
  ];
  
  checks.forEach(check => {
    const status = check.pass ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
    if (!check.pass) allPassed = false;
  });
} catch (err) {
  console.log(`  ❌ Error reading HTML: ${err.message}`);
  allPassed = false;
}

// Check CSS for glassmorphism
console.log('\n🎨 Checking CSS features:');
try {
  const css = fs.readFileSync(path.join(__dirname, 'styles.css'), 'utf8');
  
  const cssChecks = [
    { name: 'Backdrop filter', pattern: /backdrop-filter/, pass: css.includes('backdrop-filter') },
    { name: 'Glass container styles', pattern: /\.glass-container/, pass: css.includes('.glass-container') },
    { name: 'Button hover effects', pattern: /\.greet-btn:hover/, pass: css.includes('.greet-btn:hover') },
    { name: 'Confetti animation', pattern: /confettiFall/, pass: css.includes('confettiFall') },
    { name: 'Poppers animation', pattern: /popperShoot/, pass: css.includes('popperShoot') },
    { name: 'Bursts animation', pattern: /burstExplode/, pass: css.includes('burstExplode') }
  ];
  
  cssChecks.forEach(check => {
    const status = check.pass ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
    if (!check.pass) allPassed = false;
  });
} catch (err) {
  console.log(`  ❌ Error reading CSS: ${err.message}`);
  allPassed = false;
}

// Check JavaScript for animation functions
console.log('\n⚙️  Checking JavaScript features:');
try {
  const js = fs.readFileSync(path.join(__dirname, 'script.js'), 'utf8');
  
  const jsChecks = [
    { name: 'clearAnimations function', pattern: /function clearAnimations/, pass: js.includes('function clearAnimations') },
    { name: 'runConfetti function', pattern: /function runConfetti/, pass: js.includes('function runConfetti') },
    { name: 'runPoppers function', pattern: /function runPoppers/, pass: js.includes('function runPoppers') },
    { name: 'runBursts function', pattern: /function runBursts/, pass: js.includes('function runBursts') },
    { name: 'Form submit handler', pattern: /addEventListener.*submit/, pass: /addEventListener.*submit/.test(js) },
    { name: 'Animation clearing logic', pattern: /currentAnimationTimeout/, pass: js.includes('currentAnimationTimeout') },
    { name: 'isAnimating flag', pattern: /isAnimating/, pass: js.includes('isAnimating') }
  ];
  
  jsChecks.forEach(check => {
    const status = check.pass ? '✅' : '❌';
    console.log(`  ${status} ${check.name}`);
    if (!check.pass) allPassed = false;
  });
} catch (err) {
  console.log(`  ❌ Error reading JavaScript: ${err.message}`);
  allPassed = false;
}

// Final summary
console.log('\n' + '='.repeat(50));
if (allPassed) {
  console.log('✅ All checks passed! App structure is correct.');
  console.log('\n📝 Next steps:');
  console.log('   1. Open index.html in a browser');
  console.log('   2. Or run: python -m http.server 8000');
  console.log('   3. Open tests.html to run the test suite');
  process.exit(0);
} else {
  console.log('❌ Some checks failed. Please review the errors above.');
  process.exit(1);
}
