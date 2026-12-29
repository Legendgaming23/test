// Bundles src/ into one self-contained dist/index.html. Run: node build.cjs
const fs = require('fs'), path = require('path')
const esbuild = require('esbuild'), { compile } = require('tailwindcss')
;(async () => {
  const src = path.join(__dirname, 'src')
  const js = (await esbuild.build({ entryPoints: [path.join(src, 'main.jsx')], bundle: true, write: false, format: 'iife', jsx: 'automatic', legalComments: 'none', define: { 'process.env.NODE_ENV': '"production"' }, nodePaths: (process.env.NODE_PATH || '').split(':').filter(Boolean) })).outputFiles[0].text
  const tw = path.dirname(require.resolve('tailwindcss/package.json'))
  const compiler = await compile(fs.readFileSync(path.join(src, 'styles.css'), 'utf8'), { base: src, loadStylesheet: async () => ({ base: tw, content: fs.readFileSync(path.join(tw, 'index.css'), 'utf8') }) })
  const words = new Set(fs.readdirSync(src).filter(f => /\.jsx?$/.test(f)).flatMap(f => fs.readFileSync(path.join(src, f), 'utf8').split(/[\s"'`{}<>]+/)))
  const css = compiler.build([...words])
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Solar System</title>
<meta name="claude:search" content="An interactive, space-themed atlas of the solar system. Explore a 3D model, read planet profiles, try a planetary weight calculator, orbit simulator, scale comparison, formation timeline and quiz.">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${css}</style></head><body><div id="root"></div>
<script>${js.replace(/<\/script/gi, '<\\/script')}</script></body></html>`
  fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true })
  fs.writeFileSync(path.join(__dirname, 'dist/index.html'), html)
  console.log('dist/index.html', (html.length / 1024).toFixed(0), 'KB')
})()
