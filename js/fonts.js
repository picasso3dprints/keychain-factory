// ============================================================
// fonts.js — friendly font names -> Google Fonts descriptors
// Ported 1:1 from font_table in CustomNameKeychainGenerator_100Fonts.scad
// ============================================================

// [friendlyName, descriptor] — descriptor is always a plain Google Fonts
// family name now, never a weight-axis request like "Family:style=Bold".
// Every "X Bold" entry here fetches the family's default weight and gets
// its bold look from a synthetic offset instead (see SYNTHETIC_BOLD_BOOST
// in geometry.js) — requesting a variable font's bold weight axis
// directly was producing corrupted, self-intersecting (non-manifold)
// glyph outlines for an unpredictable subset of fonts (confirmed on
// Baloo 2, K2D, and Sora, and there was no reliable way to tell which of
// the other ~44 fonts using the same pattern were also affected without
// testing each one individually), most likely an opentype.js limitation
// with variable font instancing rather than anything fixable here. This
// sidesteps the whole risk category at once rather than patching fonts
// one at a time as they're discovered broken.
export const FONT_TABLE = [
  ["Anton", "Anton"],
  ["Baloo 2 Bold", "Baloo 2"],
  ["Bree Serif", "Bree Serif"],
  ["Bebas Neue", "Bebas Neue"],
  ["Archivo Black", "Archivo Black"],
  ["Bungee", "Bungee"],
  ["Righteous", "Righteous"],
  ["Bangers", "Bangers"],
  ["Comfortaa Bold", "Comfortaa"],
  ["Poetsen One", "Poetsen One"],
  ["Cinzel Decorative Bold", "Cinzel Decorative"],
  ["Damion", "Damion"],
  ["Caveat Bold", "Caveat"],
  ["Press Start 2P", "Press Start 2P"],
  ["Alfa Slab One", "Alfa Slab One"],
  ["Bagel Fat One", "Bagel Fat One"],
  ["Bakbak One", "Bakbak One"],
  ["Black Ops One", "Black Ops One"],
  ["Boogaloo", "Boogaloo"],
  ["Chewy", "Chewy"],
  ["Chonburi", "Chonburi"],
  ["Coiny", "Coiny"],
  ["Contrail One", "Contrail One"],
  ["Racing Sans One", "Racing Sans One"],
  ["Rammetto One", "Rammetto One"],
  ["Ranchers", "Ranchers"],
  ["Bevan", "Bevan"],
  ["Black Han Sans", "Black Han Sans"],
  ["Bungee Shade", "Bungee Shade"],
  ["Bungee Outline", "Bungee Outline"],
  ["Bungee Inline", "Bungee Inline"],
  ["Carter One", "Carter One"],
  ["Changa One", "Changa One"],
  ["Chango", "Chango"],
  ["Cherry Bomb One", "Cherry Bomb One"],
  ["Concert One", "Concert One"],
  ["Atomic Age", "Atomic Age"],
  ["Audiowide", "Audiowide"],
  ["Aboreto", "Aboreto"],
  ["Crete Round", "Crete Round"],
  ["DM Serif Display", "DM Serif Display"],
  ["Dangrek", "Dangrek"],
  ["Berkshire Swash", "Berkshire Swash"],
  ["Abril Fatface", "Abril Fatface"],
  ["Aldrich", "Aldrich"],
  ["Bowlby One", "Bowlby One"],
  ["Chicle", "Chicle"],
  ["Cherry Cream Soda", "Cherry Cream Soda"],
  ["Baumans", "Baumans"],
  ["ABeeZee", "ABeeZee"],
  ["Titan One", "Titan One"],
  ["Unbounded", "Unbounded"],
  ["Varela Round", "Varela Round"],
  ["Wallpoet", "Wallpoet"],
  ["Yusei Magic", "Yusei Magic"],
  ["Zen Dots", "Zen Dots"],
  ["Young Serif", "Young Serif"],
  ["Vast Shadow", "Vast Shadow"],
  ["Vina Sans", "Vina Sans"],
  ["Zen Maru Gothic", "Zen Maru Gothic"],
  ["Suez One", "Suez One"],
  ["Syncopate", "Syncopate"],
  ["Roboto", "Roboto"],
  ["Roboto Slab", "Roboto Slab"],
  ["Rubik", "Rubik"],
  ["Russo One", "Russo One"],
  ["Seymour One", "Seymour One"],
  ["Sigmar One", "Sigmar One"],
  ["Space Grotesk", "Space Grotesk"],
  ["Stalinist One", "Stalinist One"],
  ["Squada One", "Squada One"],
  ["Silkscreen", "Silkscreen"],
  ["Secular One", "Secular One"],
  ["Rye", "Rye"],
  ["Ruslan Display", "Ruslan Display"],
  ["Sancreek", "Sancreek"],
  ["Shrikhand", "Shrikhand"],
  ["Spicy Rice", "Spicy Rice"],
  ["Special Elite", "Special Elite"],
  ["MuseoModerno", "MuseoModerno"],
  ["Nerko One", "Nerko One"],
  ["New Rocker", "New Rocker"],
  ["Nixie One", "Nixie One"],
  ["New Amsterdam", "New Amsterdam"],
  ["Notable", "Notable"],
  ["Nosifer", "Nosifer"],
  ["Pacifico", "Pacifico"],
  ["Paprika", "Paprika"],
  ["Passero One", "Passero One"],
  ["Patrick Hand", "Patrick Hand"],
  ["Paytone One", "Paytone One"],
  ["Peralta", "Peralta"],
  ["Permanent Marker", "Permanent Marker"],
  ["Pirata One", "Pirata One"],
  ["Playfair Display", "Playfair Display"],
  ["Plaster", "Plaster"],
  ["Oswald", "Oswald"],
  ["Orbitron", "Orbitron"],
  ["Original Surfer", "Original Surfer"],
  ["Oleo Script", "Oleo Script"],

  // ---- +200 more, added later: bold/blocky/rounded/geometric faces
  // chosen for print-friendly thick strokes over fine hairlines. These
  // fetch each family's plain default weight and get their bold look
  // from a synthetic offset (SYNTHETIC_BOLD_BOOST in geometry.js) rather
  // than requesting the family's bold weight axis directly — see the
  // note at the top of FONT_TABLE for why.
  ["Fredoka Bold", "Fredoka"],
  ["Quicksand Bold", "Quicksand"],
  ["Nunito Bold", "Nunito"],
  ["Poppins Bold", "Poppins"],
  ["Montserrat Bold", "Montserrat"],
  ["Raleway Bold", "Raleway"],
  ["Karla Bold", "Karla"],
  ["Manrope Bold", "Manrope"],
  ["Sora Bold", "Sora"],
  ["Outfit Bold", "Outfit"],
  ["Plus Jakarta Sans Bold", "Plus Jakarta Sans"],
  ["Lexend Bold", "Lexend"],
  ["Epilogue Bold", "Epilogue"],
  ["Red Hat Display Bold", "Red Hat Display"],
  ["Urbanist Bold", "Urbanist"],
  ["Jost Bold", "Jost"],
  ["DM Sans Bold", "DM Sans"],
  ["Cabin Bold", "Cabin"],
  ["Josefin Sans Bold", "Josefin Sans"],
  ["Work Sans Bold", "Work Sans"],
  ["Exo 2", "Exo 2"],
  ["Rajdhani", "Rajdhani"],
  ["Play", "Play"],
  ["Electrolize", "Electrolize"],
  ["Michroma", "Michroma"],
  ["Chakra Petch", "Chakra Petch"],
  ["Prompt", "Prompt"],
  ["Kanit", "Kanit"],
  ["Iceland", "Iceland"],
  ["Voltaire", "Voltaire"],
  ["VT323", "VT323"],
  ["Major Mono Display", "Major Mono Display"],
  ["Turret Road", "Turret Road"],
  ["Coda", "Coda"],
  ["Faster One", "Faster One"],
  ["Monoton", "Monoton"],
  ["Frijole", "Frijole"],
  ["Fascinate", "Fascinate"],
  ["Geostar", "Geostar"],
  ["Geostar Fill", "Geostar Fill"],
  ["Nova Square", "Nova Square"],
  ["Nova Round", "Nova Round"],
  ["Nova Flat", "Nova Flat"],
  ["Nova Cut", "Nova Cut"],
  ["Nova Mono", "Nova Mono"],
  ["Rubik Mono One", "Rubik Mono One"],
  ["Rubik Bubbles", "Rubik Bubbles"],
  ["Rubik Dirt", "Rubik Dirt"],
  ["Rubik Doodle Shadow", "Rubik Doodle Shadow"],
  ["Rubik Gemstones", "Rubik Gemstones"],
  ["Rubik Iso", "Rubik Iso"],
  ["Rubik Maze", "Rubik Maze"],
  ["Rubik Microbe", "Rubik Microbe"],
  ["Rubik Moonrocks", "Rubik Moonrocks"],
  ["Rubik Puddles", "Rubik Puddles"],
  ["Rubik Storm", "Rubik Storm"],
  ["Rubik Vinyl", "Rubik Vinyl"],
  ["Rubik Wet Paint", "Rubik Wet Paint"],
  ["Rubik Spray Paint", "Rubik Spray Paint"],
  ["Rubik Marker Hatch", "Rubik Marker Hatch"],
  ["Fugaz One", "Fugaz One"],
  ["Graduate", "Graduate"],
  ["Emblema One", "Emblema One"],
  ["Erica One", "Erica One"],
  ["Miltonian", "Miltonian"],
  ["Metal Mania", "Metal Mania"],
  ["Butcherman", "Butcherman"],
  ["Creepster", "Creepster"],
  ["Eater", "Eater"],
  ["Freckle Face", "Freckle Face"],
  ["Griffy", "Griffy"],
  ["Irish Grover", "Irish Grover"],
  ["Jolly Lodger", "Jolly Lodger"],
  ["Lacquer", "Lacquer"],
  ["Londrina Outline", "Londrina Outline"],
  ["Londrina Shadow", "Londrina Shadow"],
  ["Londrina Solid", "Londrina Solid"],
  ["Mystery Quest", "Mystery Quest"],
  ["Snowburst One", "Snowburst One"],
  ["Sonsie One", "Sonsie One"],
  ["Spirax", "Spirax"],
  ["Trade Winds", "Trade Winds"],
  ["Vampiro One", "Vampiro One"],
  ["Kavoon", "Kavoon"],
  ["Kelly Slab", "Kelly Slab"],
  ["Knewave", "Knewave"],
  ["Fontdiner Swanky", "Fontdiner Swanky"],
  ["Gorditas", "Gorditas"],
  ["Gravitas One", "Gravitas One"],
  ["Henny Penny", "Henny Penny"],
  ["Modak", "Modak"],
  ["Mogra", "Mogra"],
  ["Bungee Spice", "Bungee Spice"],
  ["Cabin Sketch", "Cabin Sketch"],
  ["Caesar Dressing", "Caesar Dressing"],
  ["Chelsea Market", "Chelsea Market"],
  ["Corben", "Corben"],
  ["Days One", "Days One"],
  ["Dela Gothic One", "Dela Gothic One"],
  ["DynaPuff", "DynaPuff"],
  ["Ewert", "Ewert"],
  ["Finger Paint", "Finger Paint"],
  ["Flavors", "Flavors"],
  ["Fresca", "Fresca"],
  ["Fruktur", "Fruktur"],
  ["Galada", "Galada"],
  ["Geo", "Geo"],
  ["Goblin One", "Goblin One"],
  ["Lancelot", "Lancelot"],
  ["Load", "Load"],
  ["Macondo", "Macondo"],
  ["Mate SC", "Mate SC"],
  ["Miniver", "Miniver"],
  ["Nova Script", "Nova Script"],
  ["Offside", "Offside"],
  ["Rancho", "Rancho"],
  ["Ribeye", "Ribeye"],
  ["Ribeye Marrow", "Ribeye Marrow"],
  ["Rock 3D", "Rock 3D"],
  ["Sail", "Sail"],
  ["Sedgwick Ave", "Sedgwick Ave"],
  ["Sedgwick Ave Display", "Sedgwick Ave Display"],
  ["Shojumaru", "Shojumaru"],
  ["Sirin Stencil", "Sirin Stencil"],
  ["Skranji", "Skranji"],
  ["Sofia", "Sofia"],
  ["Stardos Stencil", "Stardos Stencil"],
  ["Stint Ultra Condensed", "Stint Ultra Condensed"],
  ["Stint Ultra Expanded", "Stint Ultra Expanded"],
  ["Supermercado One", "Supermercado One"],
  ["Tulpen One", "Tulpen One"],
  ["Bahiana", "Bahiana"],
  ["Bigshot One", "Bigshot One"],
  ["Big Shoulders Display Bold", "Big Shoulders Display"],
  ["Big Shoulders Text Bold", "Big Shoulders Text"],
  ["Big Shoulders Stencil Display", "Big Shoulders Stencil Display"],
  ["Big Shoulders Stencil Text", "Big Shoulders Stencil Text"],
  ["BioRhyme Bold", "BioRhyme"],
  ["BioRhyme Expanded", "BioRhyme Expanded"],
  ["Passion One", "Passion One"],
  ["Fjalla One", "Fjalla One"],
  ["Francois One", "Francois One"],
  ["Julius Sans One", "Julius Sans One"],
  ["Lilita One", "Lilita One"],
  ["Luckiest Guy", "Luckiest Guy"],
  ["Baloo", "Baloo"],
  ["Baloo Bhai 2", "Baloo Bhai 2"],
  ["Baloo Bhaijaan 2", "Baloo Bhaijaan 2"],
  ["Baloo Chettan 2", "Baloo Chettan 2"],
  ["Baloo Da 2", "Baloo Da 2"],
  ["Baloo Paaji 2", "Baloo Paaji 2"],
  ["Baloo Tamma 2", "Baloo Tamma 2"],
  ["Baloo Tammudu 2", "Baloo Tammudu 2"],
  ["Baloo Thambi 2", "Baloo Thambi 2"],
  ["Do Hyeon", "Do Hyeon"],
  ["Jua", "Jua"],
  ["Gugi", "Gugi"],
  ["Stylish", "Stylish"],
  ["Gaegu Bold", "Gaegu"],
  ["Gasoek One", "Gasoek One"],
  ["Kirang Haerang", "Kirang Haerang"],
  ["Single Day", "Single Day"],
  ["Poor Story", "Poor Story"],
  ["East Sea Dokdo", "East Sea Dokdo"],
  ["Yeon Sung", "Yeon Sung"],
  ["Dokdo", "Dokdo"],
  ["Song Myung", "Song Myung"],
  ["IBM Plex Sans Bold", "IBM Plex Sans"],
  ["IBM Plex Mono Bold", "IBM Plex Mono"],
  ["IBM Plex Serif Bold", "IBM Plex Serif"],
  ["Inter Tight Bold", "Inter Tight"],
  ["Red Hat Mono Bold", "Red Hat Mono"],
  ["Athiti Bold", "Athiti"],
  ["Krub Bold", "Krub"],
  ["Mitr Bold", "Mitr"],
  ["Niramit Bold", "Niramit"],
  ["Sarabun Bold", "Sarabun"],
  ["Taviraj Bold", "Taviraj"],
  ["Pridi Bold", "Pridi"],
  ["K2D Bold", "K2D"],
  ["Maitree Bold", "Maitree"],
  ["Trirong Bold", "Trirong"],
  ["Bai Jamjuree Bold", "Bai Jamjuree"],
  ["Fahkwang Bold", "Fahkwang"],
  ["Itim", "Itim"],
  ["Mali Bold", "Mali"],
  ["Sriracha", "Sriracha"],
  ["Srisakdi", "Srisakdi"],
  ["Thasadith Bold", "Thasadith"],
  ["Codystar Bold", "Codystar"],
  ["Diplomata", "Diplomata"],
  ["Grenze Gotisch", "Grenze Gotisch"],
  ["Hanalei Fill", "Hanalei Fill"],
  ["Kumar One", "Kumar One"],
  ["Kumar One Outline", "Kumar One Outline"],
  ["Odor Mean Chey", "Odor Mean Chey"],
  ["Piedra", "Piedra"],
  ["Pangolin", "Pangolin"],
  ["Redressed", "Redressed"],
  ["Snippet", "Snippet"],
];

// Build a Google Fonts CSS2 URL for a given descriptor + the exact
// characters we need. Passing `text=` makes Google return a single,
// small, already-subsetted @font-face (one file, no unicode-range
// juggling) which keeps this simple AND fast.
//
// Deliberately never requests a weight axis (no "family:wght@700" — see
// the note at the top of FONT_TABLE for why): every descriptor here is
// always a plain family name, and this only ever fetches a family's
// default weight. Simplified to match on purpose, not just because
// nothing currently needs the old branch — keeping that capability
// around, even unused, would let the exact same bug get reintroduced
// later by anyone adding a new font with the old "Family:style=Bold"
// pattern without realizing why it's now avoided.
export function googleFontsCssUrl(descriptor, text) {
  const family = encodeURIComponent(descriptor.trim()).replace(/%20/g, "+");
  const chars = encodeURIComponent(
    Array.from(new Set(Array.from(text || "TEXT"))).join("")
  );
  return `https://fonts.googleapis.com/css2?family=${family}&text=${chars}&display=swap`;
}

export function findDescriptor(friendlyName) {
  const row = FONT_TABLE.find((r) => r[0] === friendlyName);
  return row ? row[1] : FONT_TABLE[0][1];
}

// Available to everyone with no license — the first 50 fonts in
// FONT_TABLE (Anton, Baloo 2 Bold, and Bree Serif stay first among
// them for discoverability). The rest of FONT_TABLE requires a
// Personal or Commercial license key to select.
// Everything is free now — Personal License was removed once every font
// and icon (and Paint Mode) became free for everyone. Only a Commercial
// License (the right to sell what you print) is still a paid tier. Kept
// as a derived list (not just deleted) so main.js's lock-checking logic
// doesn't need to change at all — it naturally treats everything as
// unlocked when this list contains every font.
export const FREE_FONT_NAMES = FONT_TABLE.map(([name]) => name);

// Monochrome, vector (NOT color-bitmap) emoji font from Google Fonts —
// this is what makes it possible to run emoji through the exact same
// opentype.js -> outline -> extrude pipeline as regular text.
export const EMOJI_FONT_DESCRIPTOR = "Noto Emoji";

// 300 single-codepoint icons (a few include the U+FE0F variation selector,
// which geometry.js strips before rendering — that stray character was the
// cause of the stray "tofu" rectangle appearing after some icons). Deliberately
// avoids flags, skin-tone modifiers, and multi-part ZWJ sequences (couples,
// families, professions), which render unreliably across emoji fonts.
export const ICON_PALETTE = [
  "❤️", "⭐", "💳", "⚓", "🔥", "⚡", "🌙", "☀️", "🍀", "🦋",
  "🐱", "🐶", "🎮", "🎵", "✈️", "🌸", "💀", "👑", "🐝", "🌊",
  "🎯", "🚀", "🏀", "⚽", "🐉", "🦄", "💎", "🎸", "🌵", "🍕",
  "🐰", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁", "🐮", "🐷", "🐸",
  "🐵", "🐔", "🐧", "🐦", "🦉", "🐺", "🐗", "🐴", "🦓", "🦒",
  "🐘", "🐢", "🐍", "🦎", "🐙", "🐬", "🐳", "🐟", "🦈", "🦀",
  "🐌", "🐞", "🦂", "🐊", "🦖", "🌈", "✨", "🌍", "🍄", "🌹",
  "🌻", "🌼", "🌷", "🍁", "🌴", "🌲", "🎋", "♥️", "♦️", "🛡️",
  "🔱", "🔮", "💍", "🔔", "🎁", "🏆", "🥇", "🔑", "⚖️", "🧭",
  "⏰", "💡", "🎪", "🎭", "🎨", "🎲", "🍔", "🍩", "🎂", "🍎",

  // ---- +200 more: broader coverage across animals, food, sports,
  // travel/places, weather, plants, everyday objects, and symbols.
  "🐭", "🐹", "🦔", "🦇", "🦅", "🦆", "🦃", "🐓", "🦚", "🦜",
  "🐿️", "🦡", "🦨", "🦘", "🦙", "🐐", "🐑", "🐄", "🐎", "🐕",
  "🐩", "🐈", "🦥", "🦦", "🦫", "🐁", "🐀", "🦭", "🐡", "🐠",
  "🦞", "🦐", "🦑", "🐚", "🦩", "🦢", "🦟", "🕸️", "🦗", "🐛",
  "🍟", "🌭", "🍿", "🧀", "🥓", "🍳", "🥞", "🧇", "🥐", "🥖",
  "🥨", "🥯", "🍞", "🧈", "🍗", "🍖", "🥩", "🌮", "🥙", "🍝",
  "🍜", "🍲", "🍛", "🍣", "🍱", "🍤", "🍙", "🍘", "🍥", "🥟",
  "🍢", "🍡", "🍧", "🍨", "🍦", "🥧", "🧁", "🍮", "🍭", "🍬",
  "🍫", "🍯", "🍪", "🥛", "🍺", "🍷", "🍹", "🍸", "🍾", "☕",
  "🍵", "🏈", "⚾", "🥎", "🎾", "🏐", "🏉", "🥏", "🏓", "🏸",
  "🥅", "⛳", "🏹", "🎣", "🥊", "🥋", "🛹", "⛸️", "🥌", "🎿",
  "🏂", "🥈", "🥉", "🎖️", "🏵️", "🎗️", "🚗", "🚕", "🚙", "🚌",
  "🏎️", "🚓", "🚑", "🚒", "🚚", "🚜", "🛵", "🏍️", "🚲", "🛴",
  "🚂", "🚆", "🛸", "🚁", "⛵", "🚤", "🚢", "🗽", "🗼", "🏰",
  "🏯", "🎡", "🎢", "🎠", "⛲", "⛺", "🏖️", "🏜️", "🏝️", "🏔️",
  "⛰️", "🌋", "🗻", "⛅", "⛈️", "❄️", "🌪️", "🌫️", "🌀", "☔",
  "🌱", "🌿", "☘️", "🎍", "🎄", "🌰", "🍃", "🌾", "💐", "🥀",
  "🌺", "⌚", "📱", "💻", "🖥️", "📷", "🔍", "🔦", "🕯️", "💰",
  "🐾", "📦", "✏️", "📐", "✂️", "🔒", "🔨", "⚙️", "🧲", "🔗",
  "🧪", "🔬", "🔭", "💊", "🎈", "🎉", "🎀", "🎫", "🖼️", "🧶",
];

// Available to everyone with no license — the first 50 icons in
// ICON_PALETTE. The rest requires a Personal or Commercial license key
// to select.
// Same as FREE_FONT_NAMES above — every icon is free now that only a
// Commercial License remains as a paid tier.
export const FREE_ICONS = ICON_PALETTE;
