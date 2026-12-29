# The Solar System (Helios Atlas)

React 19 + Tailwind CSS 4 + Lucide icons (via react-icons). The 3D scenes use a small custom WebGL renderer
and animations use CSS, so there is no Three.js or Framer Motion dependency.

    npm install
    npm run build      # writes dist/index.html (self-contained; open it in a browser)

src/data.js      planet facts          src/scene.js     3D renderer
src/textures.js  planet surface maps   src/explore.jsx  3D explorer
src/profiles.jsx planet profiles       src/discover.jsx Sun, belts, moons, gravity
src/facts.jsx    tools and quiz        src/App.jsx      navigation, hero, footer

"Helios Atlas" is a placeholder name (header and footer in App.jsx).
