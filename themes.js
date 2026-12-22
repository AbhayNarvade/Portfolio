// The designs. Each id is a page (id.html) with two pictures: shots/id.jpg and shots/id-s.jpg for phones.
// k: which filters show it. c: the colour that fills the screen as it opens.
const THEMES = [
  { id: 'profile', name: 'Profile', line: 'A company-style page with roles, projects and proof, easy to scan.', k: 'Professional', c: '#fbe3ea' },
  { id: 'brief', name: 'The brief', line: 'Everything on one page. Tap a skill and the lines that prove it light up.', k: 'Professional', c: '#c9ecdc' },
  { id: 'bento', name: 'Bento', line: 'Colour tiles you can open, with live Pune time and slots to book.', k: 'Professional Colourful', c: '#eef1ea' },
  { id: 'magazine', name: 'Magazine', line: 'A cover shoot, a contents page and five feature stories.', k: 'Professional Editorial', c: '#ffd9cf' },
  { id: 'insights', name: 'Insights', line: 'My career as a dashboard. Pick a technology and see where I used it.', k: 'Professional Technical', c: '#eaf4f1' },
  { id: 'systems', name: 'Systems', line: 'Diagrams of what I build. Send a request and watch it travel.', k: 'Professional Technical', c: '#e8eefc' },
  { id: 'deck', name: 'Pitch deck', line: 'Nine slides for a hiring meeting. Swipe, click or use the arrow keys.', k: 'Professional Editorial', c: '#ffe27a' },
  { id: 'desktop', name: 'Desktop', line: 'A small computer with windows to open, move and stack.', k: 'Interactive Colourful', c: '#bfe3f5' },
  { id: 'type', name: 'Loud type', line: 'Letters that stretch towards your pointer, and an index that opens as you go.', k: 'Editorial Colourful', c: '#d9ccff' },
  { id: 'port', name: 'Container port', line: 'A 3D harbour. Pick a container and the crane brings it over.', k: 'Interactive Technical', c: '#ff9f7a' },
  { id: 'metro', name: 'Metro line', line: 'Scroll to drive a Pune train through my career, stop by stop.', k: 'Interactive Colourful', c: '#6d2a86' },
  { id: 'converter', name: 'Converter', line: 'Feed in my résumé. Get HTML, Markdown, text blocks or thumbnails.', k: 'Interactive Technical', c: '#ef5236' },
  { id: 'api', name: 'API reference', line: 'Documentation for a developer. Send requests, read the JSON.', k: 'Technical', c: '#f1eeff' },
  { id: 'query', name: 'Query', line: 'My career as SQL tables, printed on fanfold paper.', k: 'Technical', c: '#1f7a4d' },
  { id: 'register', name: 'The register', line: 'A cloth-bound book, with slots you can’t double-book.', k: 'Interactive Editorial', c: '#0e6a62' },
  { id: 'chat', name: 'Chat', line: 'Ask about my work. Scripted replies, true answers.', k: 'Interactive', c: '#f79a1c' },
  { id: 'chimes', name: 'Wind chimes', line: 'My skills as bamboo tubes. Brush them, or raise the wind.', k: 'Interactive', c: '#ffdf9a' },
  { id: 'oncall', name: 'On call', line: 'A pixel game. Catch the bugs before they reach production.', k: 'Interactive', c: '#4b1d6b' }
];
