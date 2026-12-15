// Run in the original design file. Only the new page receives edits.
async function build() {
  await figma.loadAllPagesAsync();
  const art = await figma.getNodeByIdAsync('20:26');
  if (!art || !art.fills || !art.fills.some((f) => f.type === 'IMAGE'))
    throw Error('Open Cozy Game App with the original Main Menu room layer.');
  const font = { family: 'Irish Grover', style: 'Regular' };
  await figma.loadFontAsync(font);
  const page = figma.createPage();
  page.name = 'Cozy Games • Playthrough';
  await figma.setCurrentPageAsync(page);
  const paint = (hex) => [
    {
      type: 'SOLID',
      color: {
        r: parseInt(hex.slice(0, 2), 16) / 255,
        g: parseInt(hex.slice(2, 4), 16) / 255,
        b: parseInt(hex.slice(4), 16) / 255,
      },
    },
  ];
  const cream = 'FFF6DF',
    sage = 'CFDEBA',
    gold = 'FFDA82';
  function screen(name, col, row) {
    const f = figma.createFrame();
    f.name = name;
    f.resize(440, 956);
    f.x = col * 540;
    f.y = row * 1070;
    f.clipsContent = true;
    const bg = figma.createRectangle();
    f.appendChild(bg);
    bg.name = 'Room';
    bg.resize(art.width, art.height);
    bg.x = art.x;
    bg.y = art.y;
    bg.fills = art.fills;
    return f;
  }
  function box(f, title, x, y, w, h, color = cream, size = 24) {
    const b = figma.createFrame();
    f.appendChild(b);
    b.name = title;
    b.resize(w, h);
    b.x = x;
    b.y = y;
    b.cornerRadius = 20;
    b.fills = paint(color);
    const t = figma.createText();
    b.appendChild(t);
    t.fontName = font;
    t.fontSize = size;
    t.characters = title;
    t.fills = paint('51382D');
    t.textAutoResize = 'NONE';
    t.resize(w - 8, h);
    t.x = 4;
    t.textAlignHorizontal = 'CENTER';
    t.textAlignVertical = 'CENTER';
    return b;
  }
  const links = [];
  function link(b, to) {
    links.push([b, to]);
  }
  const home = screen('Welcome', 0, 0),
    room = screen('Explore', 1, 0),
    settings = screen('Settings', 0, 1),
    muted = screen('Music off', 0, 2);
  box(home, 'Cozy Games', 42, 145, 356, 100, cream, 55);
  box(home, 'by twilightdreams games', 77, 253, 286, 42, cream, 20);
  link(box(home, 'Start', 110, 790, 220, 72, sage, 36), room);
  link(box(home, 'Settings', 286, 40, 132, 58), settings);
  for (const s of [settings, muted]) {
    box(s, 'Settings', 45, 258, 350, 92, cream, 42);
    link(
      box(
        s,
        s === settings ? 'Music   •   On' : 'Music   •   Off',
        45,
        360,
        350,
        68,
        sage,
      ),
      s === settings ? muted : settings,
    );
    box(s, 'Volume     40%', 45, 438, 350, 68);
    link(box(s, 'Done', 120, 542, 200, 66, sage), home);
  }
  const items = [
    ['Lamp', 317, 305, 'Light on'],
    [
      'Sudoku',
      202,
      354,
      '5  3  ·   |   ·  7  ·   |   ·  ·  ·\n6  ·  ·   |   1  9  5   |   ·  ·  ·\n·  9  8   |   ·  ·  ·   |   ·  6  ·',
    ],
    ['Coloring', 110, 277, 'Pages coming soon'],
    ['Brick Break', 365, 440, '▰ ▰ ▰ ▰ ▰\n▰ ▰ ▰ ▰ ▰\n\n●\n▬▬'],
    ['Star Catch', 255, 545, '★\n\n\n▬▬'],
    ['Matching', 141, 650, '✿     ?     ?\n\n?     ✿     ?'],
    ['Crochet', 352, 688, 'Stitch  1 / 10'],
  ];
  for (const [i, [title, x, y, preview]] of items.entries()) {
    const selected = screen(title + ' • selected', 2, i);
    link(box(room, title, x - 54, y - 26, 108, 52, cream, 18), selected);
    box(selected, title, x - 54, y - 26, 108, 52, gold, 18);
    link(box(selected, '‹ Room', 26, 42, 120, 56), room);
    if (i === 0 || i === 2) {
      link(
        box(selected, preview + '   ·   Back', 35, 808, 370, 78, gold),
        room,
      );
      continue;
    }
    const game = screen(title, 3, i);
    link(box(selected, 'Play  ' + title, 35, 808, 370, 78, sage), game);
    box(game, title, 30, 144, 380, 82, sage, 36);
    box(game, preview, 30, 240, 380, 380, cream, 26);
    link(box(game, 'Back to room', 100, 668, 240, 68, sage), room);
  }
  link(box(room, '‹ Home', 26, 42, 120, 56), home);
  for (const [b, to] of links)
    await b.setReactionsAsync([
      {
        trigger: { type: 'ON_CLICK' },
        actions: [
          {
            type: 'NODE',
            destinationId: to.id,
            navigation: 'NAVIGATE',
            transition: null,
          },
        ],
      },
    ]);
  page.selection = [home];
  figma.viewport.scrollAndZoomIntoView([home, room]);
}
build()
  .then(() => figma.closePlugin('Select Welcome and press Present.'))
  .catch((e) => figma.closePlugin(String(e)));
