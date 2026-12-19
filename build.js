// Build a clean static site without copying server code or local configuration.
const fs = require('node:fs')
const path = require('node:path')
const output = path.join(__dirname, 'dist')
const files = [
  'index.html', 'style.css', 'app.js', 'art.js', 'facts.js', 'pages.js',
  'studio.js', 'support.js', 'icon.svg', 'icons', 'Manish_Kumar_Resume.pdf',
  'navy.webp', 'p0.webp', 'p1.webp', 'PrepNexa-AI.webp', 'TechRozgaar.webp',
  'Pandal-Hoppers.webp', 'Green-Garden.webp', 'Inventory-Management.webp',
  'E-Learning-Tech-Sphere.webp', 'Dinosaur-Game.webp'
]
fs.rmSync(output, {recursive: true, force: true})
fs.mkdirSync(output)
for (const name of files) {
  fs.cpSync(path.join(__dirname, name), path.join(output, name), {recursive: true})
}
console.log('Portfolio ready in dist/')
