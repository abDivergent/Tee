// Crosswords: edit these lists to change the puzzles (letters A-Z only).
// Grids are laid out automatically; each word must share a letter with another.
const crosswordPuzzles = [
  { title: 'Puzzle 1', words: [
    { answer: "ELEPHANT", clue: "Large animal with a trunk" },
    { answer: "GIRAFFE", clue: "Tallest land animal" },
    { answer: "PENGUIN", clue: "Bird that swims but cannot fly" },
    { answer: "LEOPARD", clue: "Spotted big cat" },
    { answer: "DOLPHIN", clue: "Clever sea mammal" },
    { answer: "ZEBRA", clue: "Striped grazer" },
    { answer: "OTTER", clue: "Playful river swimmer" },
    { answer: "CAMEL", clue: "Desert transport" },
    { answer: "HIPPO", clue: "River heavyweight" },
    { answer: "EAGLE", clue: "Bird of prey" }
  ] },
  { title: 'Puzzle 2', words: [
    { answer: "PANCAKE", clue: "Flat breakfast treat" },
    { answer: "AVOCADO", clue: "Green fruit with a big pip" },
    { answer: "BILTONG", clue: "Dried meat snack" },
    { answer: "CHEESE", clue: "Pizza topping from milk" },
    { answer: "BANANA", clue: "Yellow curved fruit" },
    { answer: "PASTA", clue: "Italian staple" },
    { answer: "HONEY", clue: "Made by bees" },
    { answer: "BREAD", clue: "Bakery loaf" },
    { answer: "SALAD", clue: "Bowl of greens" },
    { answer: "APPLE", clue: "Fruit that keeps the doctor away" }
  ] },
  { title: 'Puzzle 3', words: [
    { answer: "SPRINGBOK", clue: "National animal" },
    { answer: "PROTEA", clue: "National flower" },
    { answer: "PRETORIA", clue: "City of jacarandas" },
    { answer: "DURBAN", clue: "Port famous for bunny chow" },
    { answer: "KRUGER", clue: "Big national park" },
    { answer: "BRAAI", clue: "Outdoor cookout" },
    { answer: "KAROO", clue: "Semi-desert region" },
    { answer: "RAND", clue: "Local currency" },
    { answer: "UBUNTU", clue: "Shared humanity" },
    { answer: "SOWETO", clue: "Township south-west of Johannesburg" }
  ] },
  { title: 'Puzzle 4', words: [
    { answer: "AUSTRALIA", clue: "Home of the kangaroo" },
    { answer: "PARIS", clue: "City of the Eiffel Tower" },
    { answer: "EGYPT", clue: "Land of the pyramids" },
    { answer: "TOKYO", clue: "Capital of Japan" },
    { answer: "BRAZIL", clue: "Home of the Amazon carnival" },
    { answer: "NAIROBI", clue: "Capital of Kenya" },
    { answer: "CANADA", clue: "Maple leaf country" },
    { answer: "ROME", clue: "City of the Colosseum" },
    { answer: "SAHARA", clue: "Vast African desert" },
    { answer: "NILE", clue: "River through Cairo" }
  ] },
  { title: 'Puzzle 5', words: [
    { answer: "KITCHEN", clue: "Room for cooking" },
    { answer: "BLANKET", clue: "Warm bed cover" },
    { answer: "MIRROR", clue: "It shows your reflection" },
    { answer: "PILLOW", clue: "Head rest" },
    { answer: "KETTLE", clue: "It boils water" },
    { answer: "CUPBOARD", clue: "Storage with doors" },
    { answer: "CARPET", clue: "Floor covering" },
    { answer: "WINDOW", clue: "Pane in a wall" },
    { answer: "CHAIR", clue: "Seat for one" },
    { answer: "SOFA", clue: "Lounge seat" }
  ] },
  { title: 'Puzzle 6', words: [
    { answer: "MOUNTAIN", clue: "Very high ground" },
    { answer: "RAINBOW", clue: "Arc of colours" },
    { answer: "THUNDER", clue: "It follows lightning" },
    { answer: "FOREST", clue: "Many trees" },
    { answer: "ISLAND", clue: "Land surrounded by water" },
    { answer: "RIVER", clue: "It flows to the sea" },
    { answer: "CLOUD", clue: "White puff in the sky" },
    { answer: "STORM", clue: "Wild weather" },
    { answer: "VALLEY", clue: "Low land between hills" },
    { answer: "OCEAN", clue: "Very large sea" }
  ] },
  { title: 'Puzzle 7', words: [
    { answer: "GUITAR", clue: "Six-stringed instrument" },
    { answer: "PIANO", clue: "It has black and white keys" },
    { answer: "DRUMMER", clue: "Keeps the band's beat" },
    { answer: "CHORUS", clue: "Repeated part of a song" },
    { answer: "DIRECTOR", clue: "Says 'Action!'" },
    { answer: "CINEMA", clue: "Place to see a film" },
    { answer: "POPCORN", clue: "Movie snack" },
    { answer: "ACTOR", clue: "Performer in a play" },
    { answer: "OPERA", clue: "Sung drama" },
    { answer: "DANCE", clue: "Move to music" }
  ] },
  { title: 'Puzzle 8', words: [
    { answer: "CRICKET", clue: "Game with wickets" },
    { answer: "RUGBY", clue: "Game with scrums" },
    { answer: "TENNIS", clue: "Played at Wimbledon" },
    { answer: "SOCCER", clue: "Bafana Bafana's game" },
    { answer: "NETBALL", clue: "No dribbling allowed here" },
    { answer: "MARATHON", clue: "42 km race" },
    { answer: "SWIMMER", clue: "Athlete in a pool" },
    { answer: "REFEREE", clue: "Blows the whistle" },
    { answer: "MEDAL", clue: "Olympic prize" },
    { answer: "GOLF", clue: "Played with clubs" }
  ] },
  { title: 'Puzzle 9', words: [
    { answer: "ROMANCE", clue: "Love story" },
    { answer: "ROSES", clue: "Classic Valentine flowers" },
    { answer: "CHOCOLATE", clue: "Sweet gift in a box" },
    { answer: "CUPID", clue: "Archer of love" },
    { answer: "KISSES", clue: "Pecks" },
    { answer: "SWEETHEART", clue: "Darling" },
    { answer: "FOREVER", clue: "For all time" },
    { answer: "DATE", clue: "Night out for two" },
    { answer: "HEART", clue: "Symbol of love" },
    { answer: "ADORE", clue: "Love dearly" }
  ] },
  { title: 'Puzzle 10', words: [
    { answer: "CALENDAR", clue: "It shows the months" },
    { answer: "LIBRARY", clue: "Place to borrow books" },
    { answer: "DOCTOR", clue: "They treat patients" },
    { answer: "BICYCLE", clue: "Two-wheeler" },
    { answer: "CLOCK", clue: "It tells the time" },
    { answer: "SCHOOL", clue: "Place of lessons" },
    { answer: "LETTER", clue: "Posted message" },
    { answer: "OCEAN", clue: "Very large sea" },
    { answer: "TICKET", clue: "You need it to board" },
    { answer: "CAMERA", clue: "It takes photos" }
  ] },
  { title: 'Special Puzzle', invitation: true, words: [
    { answer: "ANNIVERSARY", clue: "Yearly celebration" },
    { answer: "SEVENTEEN", clue: "Sixteen plus one" },
    { answer: "JANUARY", clue: "First month of the year" },
    { answer: "SUNDAY", clue: "Day before Monday" },
    { answer: "FOUR", clue: "Number of sides on a square" },
    { answer: "GOLDEN", clue: "Like the colour of honey" },
    { answer: "HOUR", clue: "Sixty minutes" },
    { answer: "GRILL", clue: "Cook over direct heat" },
    { answer: "SMART", clue: "Clever" },
    { answer: "CASUAL", clue: "Relaxed and informal" },
    { answer: "DATE", clue: "Sweet fruit from a palm" }
  ] }
];

(() => {
    const STEP = { across: [0, 1], down: [1, 0] };
    const key = (r, c) => `${r},${c}`;

    // Greedy layout: place each word where it crosses the most letters.
    function buildLayout(words) {
        const letters = new Map();
        const placed = [];

        function score(word, row, col, dir) {
            const [dr, dc] = STEP[dir];
            if (letters.has(key(row - dr, col - dc))) return -1;
            if (letters.has(key(row + dr * word.length, col + dc * word.length))) return -1;
            let crossings = 0;
            for (let i = 0; i < word.length; i++) {
                const r = row + dr * i;
                const c = col + dc * i;
                const existing = letters.get(key(r, c));
                if (existing) {
                    if (existing.letter !== word[i] || existing.dirs.has(dir)) return -1;
                    crossings++;
                } else if (letters.has(key(r + dc, c + dr)) || letters.has(key(r - dc, c - dr))) {
                    return -1; // would touch a neighbouring word
                }
            }
            return crossings;
        }

        function place(entry, row, col, dir) {
            const [dr, dc] = STEP[dir];
            [...entry.answer].forEach((letter, i) => {
                const k = key(row + dr * i, col + dc * i);
                if (!letters.has(k)) letters.set(k, { letter, dirs: new Set() });
                letters.get(k).dirs.add(dir);
            });
            placed.push({ ...entry, row, col, dir });
        }

        function bestSpot(word) {
            let best = null;
            for (const [k, cell] of letters) {
                const [r, c] = k.split(',').map(Number);
                for (let i = 0; i < word.length; i++) {
                    if (word[i] !== cell.letter) continue;
                    for (const dir of ['across', 'down']) {
                        const row = r - STEP[dir][0] * i;
                        const col = c - STEP[dir][1] * i;
                        const crossings = score(word, row, col, dir);
                        if (crossings < 1) continue;
                        // Prefer more crossings, then a compact, squarish grid.
                        const cells = [...letters.keys()].map(s => s.split(',').map(Number));
                        cells.push([row, col], [row + STEP[dir][0] * (word.length - 1), col + STEP[dir][1] * (word.length - 1)]);
                        const rows = cells.map(p => p[0]);
                        const cols = cells.map(p => p[1]);
                        const height = Math.max(...rows) - Math.min(...rows) + 1;
                        const width = Math.max(...cols) - Math.min(...cols) + 1;
                        const value = crossings * 10 - Math.max(width, height) - width;
                        if (!best || value > best.value) best = { row, col, dir, value };
                    }
                }
            }
            return best;
        }

        const queue = [...words];
        place(queue.shift(), 0, 0, 'across');
        let stalled = 0;
        while (queue.length && stalled < queue.length) {
            const entry = queue.shift();
            const spot = bestSpot(entry.answer);
            if (spot) {
                place(entry, spot.row, spot.col, spot.dir);
                stalled = 0;
            } else {
                queue.push(entry);
                stalled++;
            }
        }
        if (queue.length) console.warn('Crossword words that did not fit:', queue.map(w => w.answer));

        // Shift to start at 0,0 and number the clues in reading order.
        const minRow = Math.min(...placed.map(w => w.row));
        const minCol = Math.min(...placed.map(w => w.col));
        placed.forEach(w => { w.row -= minRow; w.col -= minCol; });
        placed.sort((a, b) => a.row - b.row || a.col - b.col);
        const numbers = new Map();
        placed.forEach(w => {
            const k = key(w.row, w.col);
            if (!numbers.has(k)) numbers.set(k, numbers.size + 1);
            w.number = numbers.get(k);
        });
        return placed;
    }

    const grid = document.getElementById('crossword-grid');
    const status = document.getElementById('crossword-status');
    const picker = document.getElementById('crossword-picker');
    const typed = new Map(); // letters entered so far, kept per puzzle
    const cells = new Map();
    let words = [];
    let direction = 'across';
    let current = null;

    function select(cell) {
        current = cell;
        if (!cell.words[direction]) direction = cell.words.across ? 'across' : 'down';
        const word = cell.words[direction];
        cells.forEach(c => c.wrapper.classList.toggle('in-word', word.cells.includes(c)));
        document.querySelectorAll('.cw-clue').forEach(li => {
            li.classList.toggle('active', li.dataset.clue === `${word.number}-${word.dir}`);
        });
    }

    function move(offset) {
        const word = current.words[direction];
        const next = word.cells[word.cells.indexOf(current) + offset];
        if (next) next.input.focus();
        return next;
    }

    const envelope = document.getElementById('invite-envelope');
    const card = document.getElementById('invite-card');
    const accept = document.getElementById('invite-accept');

    function hideInvitation() {
        envelope.hidden = card.hidden = true;
        accept.disabled = false;
        accept.textContent = "It's a date ♥";
    }

    envelope.addEventListener('click', () => {
        envelope.hidden = true;
        card.hidden = false;
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    accept.addEventListener('click', () => {
        accept.disabled = true;
        accept.textContent = 'See you on the 17th ♥';
    });

    // Hints: each heart fills in one letter, six per puzzle
    const hintNotes = [
        'A little love, a little letter.',
        'Because you asked so nicely.',
        "I can't watch you struggle.",
        'Okay, but you owe me a kiss.',
        'That one costs two kisses.',
        "Last heart. I know you've got this."
    ];
    const heartsUsed = new Map(); // per puzzle
    // Progress is saved in this browser. A puzzle whose words change starts afresh.
    const storageKey = 'crossword-progress';
    const signature = index => crosswordPuzzles[index].words.map(w => w.answer).join();

    function readStore() {
        try {
            return JSON.parse(localStorage.getItem(storageKey)) || {};
        } catch {
            return {}; // storage blocked or unreadable: play without saving
        }
    }

    function save() {
        const index = Number(picker.value);
        const store = readStore();
        store[crosswordPuzzles[index].title] = {
            words: signature(index),
            letters: [...typed.get(index)].filter(([, letter]) => letter),
            hearts: heartsUsed.get(index) || 0
        };
        try {
            localStorage.setItem(storageKey, JSON.stringify(store));
        } catch {
            // storage full or blocked: progress lasts until the page closes
        }
    }

    function restore() {
        const store = readStore();
        crosswordPuzzles.forEach((puzzle, index) => {
            const entry = store[puzzle.title];
            if (!entry || entry.words !== signature(index)) return;
            typed.set(index, new Map(entry.letters));
            heartsUsed.set(index, entry.hearts);
        });
    }

    const help = document.getElementById('hint-help');
    const explain = document.getElementById('hint-explain');
    help.addEventListener('click', () => {
        explain.hidden = !explain.hidden;
        help.setAttribute('aria-expanded', String(!explain.hidden));
    });
    const hintNote = document.getElementById('hint-note');
    const hearts = hintNotes.map((note, i) => {
        const heart = document.createElement('button');
        heart.className = 'hint-heart';
        heart.textContent = '♥';
        heart.setAttribute('aria-label', `Hint ${i + 1} of ${hintNotes.length}`);
        heart.addEventListener('click', giveHint);
        document.getElementById('hint-hearts').appendChild(heart);
        return heart;
    });

    // Fade the hearts already spent on the selected puzzle
    function showHints() {
        const used = heartsUsed.get(Number(picker.value)) || 0;
        hearts.forEach((heart, i) => { heart.disabled = i >= hearts.length - used; });
        hintNote.textContent = used ? hintNotes[used - 1] : '';
    }

    function giveHint() {
        // Help with the selected word; if it is already right, the next unfinished one
        const unfinished = word => word && word.cells.some(c => c.input.value !== c.letter);
        const selected = current && current.words[direction];
        const word = unfinished(selected) ? selected : words.find(unfinished);
        if (!word) return;

        const cell = word.cells.find(c => c.input.value !== c.letter);
        cell.input.value = cell.letter;
        typed.get(Number(picker.value)).set(key(cell.row, cell.col), cell.letter);
        cell.wrapper.classList.remove('wrong');
        cell.wrapper.classList.add('right');
        direction = word.dir;
        select(cell);

        const index = Number(picker.value);
        heartsUsed.set(index, (heartsUsed.get(index) || 0) + 1);
        showHints();
        save();
        if ([...cells.values()].every(c => c.input.value)) checkSolved();
    }

    // The Special Puzzle stays sealed until 5 January (the visitor's own clock)
    const unlockDate = new Date(2027, 0, 5);
    const sealed = document.getElementById('sealed-file');
    const layout = document.querySelector('.cw-layout');

    // Tick down on the sealed file, and open it the moment it unlocks
    const countdown = document.getElementById('countdown');
    let timer = null;

    function tick() {
        const left = Math.ceil((unlockDate - new Date()) / 1000);
        if (left <= 0) {
            load(Number(picker.value));
            return;
        }
        const parts = [
            [Math.floor(left / 86400), 'day'],
            [Math.floor(left / 3600) % 24, 'hour'],
            [Math.floor(left / 60) % 60, 'minute'],
            [left % 60, 'second']
        ];
        countdown.textContent = 'Opens in ' + parts.map(([n, unit]) => `${n} ${unit}${n === 1 ? '' : 's'}`).join(', ');
    }

    function load(index) {
        const locked = !!crosswordPuzzles[index].invitation && new Date() < unlockDate;
        sealed.hidden = !locked;
        layout.hidden = locked;
        countdown.hidden = !locked;
        clearInterval(timer);
        if (locked) {
            tick();
            timer = setInterval(tick, 1000);
        }
        hideInvitation();
        showHints();
        words = buildLayout(crosswordPuzzles[index].words);
        const saved = typed.get(index) || new Map();
        typed.set(index, saved);
        cells.clear();
        grid.innerHTML = '';
        status.textContent = '';
        document.getElementById('clues-across').innerHTML = '';
        document.getElementById('clues-down').innerHTML = '';
        direction = 'across';
        current = null;

        words.forEach(word => {
            word.cells = [...word.answer].map((letter, i) => {
                const row = word.row + STEP[word.dir][0] * i;
                const col = word.col + STEP[word.dir][1] * i;
                let cell = cells.get(key(row, col));
                if (!cell) {
                    cell = { row, col, letter, words: {} };
                    cells.set(key(row, col), cell);
                }
                cell.words[word.dir] = word;
                return cell;
            });
        });

        const columns = Math.max(...[...cells.values()].map(c => c.col)) + 1;
        const rows = Math.max(...[...cells.values()].map(c => c.row)) + 1;
        grid.style.setProperty('--cols', columns);

        // Black squares fill every position that holds no letter
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < columns; col++) {
                if (cells.has(key(row, col))) continue;
                const block = document.createElement('div');
                block.className = 'cw-block';
                block.style.gridRow = row + 1;
                block.style.gridColumn = col + 1;
                grid.appendChild(block);
            }
        }

        cells.forEach(cell => {
            const wrapper = document.createElement('div');
            wrapper.className = 'cw-cell';
            wrapper.style.gridRow = cell.row + 1;
            wrapper.style.gridColumn = cell.col + 1;

            const starts = words.find(w => w.row === cell.row && w.col === cell.col);
            if (starts) {
                const number = document.createElement('span');
                number.className = 'cw-number';
                number.textContent = starts.number;
                wrapper.appendChild(number);
            }

            const input = document.createElement('input');
            input.type = 'text';
            input.autocomplete = 'off';
            input.autocapitalize = 'characters';
            input.spellcheck = false;
            input.setAttribute('aria-label', `Row ${cell.row + 1}, column ${cell.col + 1}`);
            input.value = saved.get(key(cell.row, cell.col)) || '';
            wrapper.appendChild(input);
            grid.appendChild(wrapper);
            cell.input = input;
            cell.wrapper = wrapper;

            input.addEventListener('focus', () => select(cell));
            // A second click on the same square switches between across and down.
            input.addEventListener('mousedown', () => {
                if (document.activeElement === input && cell.words.across && cell.words.down) {
                    direction = direction === 'across' ? 'down' : 'across';
                    select(cell);
                }
            });
            input.addEventListener('input', () => {
                const letters = input.value.toUpperCase().replace(/[^A-Z]/g, '');
                input.value = letters.slice(-1);
                saved.set(key(cell.row, cell.col), input.value);
                save();
                wrapper.classList.remove('wrong', 'right');
                status.textContent = '';
                if (input.value) {
                    move(1);
                    checkSolved();
                }
            });
            input.addEventListener('keydown', e => {
                const arrows = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] };
                if (arrows[e.key]) {
                    e.preventDefault();
                    const [dr, dc] = arrows[e.key];
                    direction = dr ? 'down' : 'across';
                    const next = cells.get(key(cell.row + dr, cell.col + dc));
                    if (next) next.input.focus();
                    else select(cell);
                } else if (e.key === 'Backspace' && !input.value) {
                    e.preventDefault();
                    const previous = move(-1);
                    if (previous) {
                        previous.input.value = '';
                        saved.delete(key(previous.row, previous.col));
                        save();
                        previous.wrapper.classList.remove('wrong', 'right');
                    }
                } else if (/^[a-z]$/i.test(e.key) && input.value && !e.ctrlKey && !e.metaKey) {
                    input.select(); // typing over a filled square replaces it
                }
            });
        });

        words.forEach(word => {
            const li = document.createElement('li');
            const button = document.createElement('button');
            button.className = 'cw-clue';
            button.dataset.clue = `${word.number}-${word.dir}`;
            button.textContent = `${word.number}. ${word.clue} (${word.answer.length})`;
            button.addEventListener('click', () => {
                direction = word.dir;
                const target = word.cells.find(c => !c.input.value) || word.cells[0];
                target.input.focus();
                select(target);
            });
            li.appendChild(button);
            document.getElementById(`clues-${word.dir}`).appendChild(li);
        });
        if ([...cells.values()].every(c => c.input.value)) checkSolved();
    }

    function checkSolved() {
        const solved = [...cells.values()].every(c => c.input.value === c.letter);
        status.classList.toggle('done', solved);
        if (solved && crosswordPuzzles[picker.value].invitation) envelope.hidden = !card.hidden;
        if (solved) status.textContent = 'Puzzle solved. Brilliant work, Detective ♥';
        return solved;
    }

    document.getElementById('crossword-check').addEventListener('click', () => {
        cells.forEach(c => {
            c.wrapper.classList.toggle('right', c.input.value === c.letter);
            c.wrapper.classList.toggle('wrong', !!c.input.value && c.input.value !== c.letter);
        });
        if (!checkSolved()) status.textContent = 'Not quite yet. Keep investigating...';
    });

    document.getElementById('crossword-clear').addEventListener('click', () => {
        cells.forEach(c => {
            c.input.value = '';
            c.wrapper.classList.remove('right', 'wrong');
        });
        typed.get(Number(picker.value)).clear();
        heartsUsed.delete(Number(picker.value));
        showHints();
        save();
        hideInvitation();
        status.textContent = '';
    });

    crosswordPuzzles.forEach((puzzle, i) => picker.add(new Option(puzzle.title, i)));
    picker.addEventListener('change', () => load(Number(picker.value)));
    picker.value = 0;
    restore();
    load(0);
})();
