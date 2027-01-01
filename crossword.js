// Crossword: edit this list to change the puzzle (letters A-Z only).
// The grid is laid out automatically; each word must share a letter with another.
const crosswordWords = [
    { answer: 'VALENTINE', clue: 'Will you be my ___?' },
    { answer: 'DETECTIVE', clue: '"Yes, ___ ♥"' },
    { answer: 'LITCHI', clue: 'The fruit we both flexed' },
    { answer: 'SCONES', clue: 'What got compiled' },
    { answer: 'COFFEE', clue: '"Best ___ imo"' },
    { answer: 'GOLDEN', clue: '___ Hour Grill' },
    { answer: 'BUNNY', clue: 'Long ears, and it hides in Lead B 😊' },
    { answer: 'EGGS', clue: 'The Speckled ___ incident' },
    { answer: 'MEME', clue: 'Dololo ___ game' }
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
    const words = buildLayout(crosswordWords);
    const cells = new Map();
    let direction = 'across';
    let current = null;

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
    grid.style.setProperty('--cols', columns);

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
            const typed = input.value.toUpperCase().replace(/[^A-Z]/g, '');
            input.value = typed.slice(-1);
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
                    previous.wrapper.classList.remove('wrong', 'right');
                }
            } else if (/^[a-z]$/i.test(e.key) && input.value && !e.ctrlKey && !e.metaKey) {
                input.select(); // typing over a filled square replaces it
            }
        });
    });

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

    function checkSolved() {
        const solved = [...cells.values()].every(c => c.input.value === c.letter);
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
        status.textContent = '';
    });
})();
