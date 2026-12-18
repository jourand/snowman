// ---------------------------------------------------------------
// THE STICKERS
// Each sticker has a name, a width (how wide it is compared to the
// snowman picture, so 0.3 = 30%), which tray it sits in, and a
// drawing (an SVG). To add a new sticker, copy one and change it!
// ---------------------------------------------------------------
const stickers = [
  {
    name: 'Top hat', width: 0.36, tray: 'left',
    svg: `<svg viewBox="0 0 150 130">
            <rect x="30" y="5" width="90" height="100" rx="6" fill="#222"/>
            <rect x="30" y="72" width="90" height="16" fill="#b3202a"/>
            <ellipse cx="75" cy="110" rx="72" ry="16" fill="#222"/>
          </svg>`
  },
  {
    name: 'Beanie', width: 0.34, tray: 'left',
    svg: `<svg viewBox="0 0 140 120">
            <circle cx="70" cy="18" r="16" fill="#fff" stroke="#ddd" stroke-width="3"/>
            <path d="M 12 95 Q 12 25 70 25 Q 128 25 128 95 Z" fill="#d9364a"/>
            <path d="M 30 50 h80 M 22 70 h96" stroke="#fff" stroke-width="7"/>
            <rect x="6" y="88" width="128" height="26" rx="10" fill="#b3202a"/>
          </svg>`
  },
  {
    name: 'Party hat', width: 0.22, tray: 'left',
    svg: `<svg viewBox="0 0 90 120">
            <path d="M 45 10 L 85 110 L 5 110 Z" fill="#7b5cd6"/>
            <path d="M 30 48 L 60 48 M 20 75 L 70 75" stroke="#ffd23f" stroke-width="8"/>
            <circle cx="45" cy="10" r="10" fill="#ffd23f"/>
          </svg>`
  },
  {
    name: 'Striped scarf', width: 0.48, tray: 'left',
    svg: `<svg viewBox="0 0 200 150">
            <rect x="10" y="10" width="180" height="40" rx="20" fill="#d9364a"/>
            <path d="M 50 12 v36 M 90 12 v36 M 130 12 v36 M 170 15 v30" stroke="#fff" stroke-width="10"/>
            <path d="M 130 35 L 165 35 L 175 140 L 140 140 Z" fill="#d9364a"/>
            <path d="M 136 70 h33 M 139 105 h34" stroke="#fff" stroke-width="10"/>
            <path d="M 142 140 v8 M 152 140 v8 M 162 140 v8 M 172 140 v8" stroke="#d9364a" stroke-width="4"/>
          </svg>`
  },
  {
    name: 'Blue scarf', width: 0.48, tray: 'left',
    svg: `<svg viewBox="0 0 200 150">
            <rect x="10" y="10" width="180" height="40" rx="20" fill="#2f7dd1"/>
            <path d="M 40 35 L 75 35 L 60 140 L 25 140 Z" fill="#2563a8"/>
            <path d="M 30 140 v8 M 40 140 v8 M 50 140 v8 M 60 140 v8" stroke="#2563a8" stroke-width="4"/>
          </svg>`
  },
  {
    name: 'Bow tie', width: 0.16, tray: 'left',
    svg: `<svg viewBox="0 0 80 40">
            <path d="M 40 20 L 4 4 L 4 36 Z M 40 20 L 76 4 L 76 36 Z" fill="#2fa36b"/>
            <rect x="32" y="12" width="16" height="16" rx="4" fill="#23804f"/>
          </svg>`
  },
  {
    name: 'Carrot nose', width: 0.17, tray: 'right',
    svg: `<svg viewBox="0 0 70 30">
            <path d="M 4 15 L 66 4 Q 70 15 66 26 Z" fill="#f28a1d"/>
            <path d="M 30 10 l4 8 M 45 7 l4 9" stroke="#c96a0d" stroke-width="3"/>
          </svg>`
  },
  {
    name: 'Coal', width: 0.06, tray: 'right',
    svg: `<svg viewBox="0 0 24 24">
            <path d="M 4 9 L 10 3 L 19 5 L 22 14 L 15 21 L 6 19 Z" fill="#2b2b2b"/>
            <circle cx="11" cy="9" r="2.5" fill="#555"/>
          </svg>`
  },
  {
    name: 'Pipe', width: 0.2, tray: 'right',
    svg: `<svg viewBox="0 0 80 50">
            <path d="M 4 12 Q 30 16 48 26" stroke="#5a3a1e" stroke-width="6" fill="none" stroke-linecap="round"/>
            <path d="M 46 18 h28 v18 q0 12 -14 12 q-14 0 -14 -12 Z" fill="#7a4a24"/>
            <ellipse cx="60" cy="18" rx="14" ry="4" fill="#3a2410"/>
          </svg>`
  },
  {
    name: 'Sunglasses', width: 0.3, tray: 'right',
    svg: `<svg viewBox="0 0 120 40">
            <rect x="6" y="6" width="44" height="28" rx="10" fill="#222"/>
            <rect x="70" y="6" width="44" height="28" rx="10" fill="#222"/>
            <path d="M 50 14 Q 60 8 70 14" stroke="#222" stroke-width="5" fill="none"/>
            <path d="M 14 12 l10 0" stroke="#fff" stroke-width="3" opacity="0.6"/>
          </svg>`
  },
  {
    name: 'Left arm', width: 0.36, tray: 'right',
    svg: `<svg viewBox="0 0 150 110">
            <g stroke="#6b4423" stroke-width="7" stroke-linecap="round" fill="none">
              <path d="M 145 100 L 15 20"/>
              <path d="M 40 36 L 30 8"/>
              <path d="M 30 28 L 4 30"/>
            </g>
          </svg>`
  },
  {
    name: 'Right arm', width: 0.36, tray: 'right',
    svg: `<svg viewBox="0 0 150 110">
            <g stroke="#6b4423" stroke-width="7" stroke-linecap="round" fill="none">
              <path d="M 5 100 L 135 20"/>
              <path d="M 110 36 L 120 8"/>
              <path d="M 120 28 L 146 30"/>
            </g>
          </svg>`
  }
];

const stage = document.getElementById('stage');

// Put every sticker into its tray
stickers.forEach(function (sticker) {
  const item = document.createElement('div');
  item.className = 'tray-item';
  item.title = sticker.name;
  item.innerHTML = sticker.svg;
  document.getElementById('tray-' + sticker.tray).appendChild(item);

  // Grabbing from the tray makes a brand-new copy, like a sticker book
  item.addEventListener('pointerdown', function (event) {
    event.preventDefault();
    const copy = document.createElement('div');
    copy.innerHTML = sticker.svg;
    copy.dataset.width = sticker.width;
    startDrag(copy, event);
  });
});

// ---------------------------------------------------------------
// DRAGGING
// While you hold a sticker it floats above everything and follows
// your mouse (or finger). When you let go, we check: is it over the
// snowman? Then it sticks. If not, it disappears.
// ---------------------------------------------------------------
function startDrag(sticker, event) {
  sticker.className = 'dragging';
  sticker.style.width = (sticker.dataset.width * stage.offsetWidth) + 'px';
  document.body.appendChild(sticker);
  moveTo(event);

  function moveTo(e) {
    sticker.style.left = e.clientX + 'px';
    sticker.style.top = e.clientY + 'px';
  }

  function drop(e) {
    document.removeEventListener('pointermove', moveTo);
    document.removeEventListener('pointerup', drop);
    document.removeEventListener('pointercancel', drop);

    const box = stage.getBoundingClientRect();
    const isOverSnowman =
      e.clientX > box.left && e.clientX < box.right &&
      e.clientY > box.top && e.clientY < box.bottom;

    if (isOverSnowman) {
      // Save the spot as a percent, so it stays put if the window resizes
      sticker.className = 'placed';
      sticker.style.left = ((e.clientX - box.left) / box.width * 100) + '%';
      sticker.style.top = ((e.clientY - box.top) / box.height * 100) + '%';
      sticker.style.width = (sticker.dataset.width * 100) + '%';
      stage.appendChild(sticker);   // added last = drawn on top
    } else {
      sticker.classList.add('poof');
      setTimeout(function () { sticker.remove(); }, 250);
    }
  }

  document.addEventListener('pointermove', moveTo);
  document.addEventListener('pointerup', drop);
  document.addEventListener('pointercancel', drop);
}

// Stickers already on the snowman can be picked up again
stage.addEventListener('pointerdown', function (event) {
  const sticker = event.target.closest('.placed');
  if (!sticker) return;
  event.preventDefault();
  startDrag(sticker, event);
});

// "Start over" takes everything off
document.getElementById('reset').addEventListener('click', function () {
  stage.querySelectorAll('.placed').forEach(function (s) { s.remove(); });
});
