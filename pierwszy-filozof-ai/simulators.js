// Interaktywny moduł sylogizmu Barbara na Slajdzie 3 (A - najszerszy, B - średni, C - najwęższy)
const syllogismPresets = [
  {
    a: 'śmiertelny',
    b: 'człowiek',
    c: 'Grek',
    p1: 'Każdy <strong>człowiek</strong> jest <strong>śmiertelny</strong>.',
    p2: 'Każdy <strong class="text-accent">Grek</strong> jest <strong>człowiekiem</strong>.',
    conc: 'Zatem: Każdy <strong class="text-accent">Grek</strong> jest <strong>śmiertelny</strong>.',
    scope: '[A: śmiertelny ⊃ [B: człowiek ⊃ <strong class="text-accent">[C: Grek]</strong>]]',
    note: 'Nawet nie wiedząc, kim są Grecy, wiemy, że wniosek wynika niezawodnie z formy.',
  },
  {
    a: 'człowiek',
    b: 'Grek',
    c: 'Ateńczyk',
    p1: 'Każdy <strong>Grek</strong> jest <strong>człowiekiem</strong>.',
    p2: 'Każdy <strong class="text-accent">Ateńczyk</strong> jest <strong>Grekiem</strong>.',
    conc: 'Zatem: Każdy <strong class="text-accent">Ateńczyk</strong> jest <strong>człowiekiem</strong>.',
    scope: '[A: człowiek ⊃ [B: Grek ⊃ <strong class="text-accent">[C: Ateńczyk]</strong>]]',
    note: 'Nawet nie wiedząc, kim są Ateńczycy i Grecy, wiemy, że wniosek wynika niezawodnie z formy.',
  },
  {
    a: 'P',
    b: 'M',
    c: 'S',
    p1: 'Każde <strong class="font-mono">M</strong> jest <strong class="font-mono">P</strong>.',
    p2: 'Każde <strong class="text-accent font-mono">S</strong> jest <strong class="font-mono">M</strong>.',
    conc: 'Zatem: Każde <strong class="text-accent font-mono">S</strong> jest <strong class="font-mono">P</strong>.',
    scope: '[A (większy) ⊃ [B (średni) ⊃ <strong class="text-accent">[C (mniejszy)]</strong>]]',
    note: 'Czysty schemat Arystotelesa z Analityk pierwszych: jeśli A orzeka się o każdym B, a B o każdym C, to A orzeka się o każdym C.',
  },
];

function updateSyllogism(presetIdx) {
  const item = syllogismPresets[presetIdx];
  document.getElementById('syl-var-a').textContent = item.a;
  document.getElementById('syl-var-b').textContent = item.b;
  document.getElementById('syl-var-c').textContent = item.c;
  document.getElementById('syl-prem-1').innerHTML = item.p1;
  document.getElementById('syl-prem-2').innerHTML = item.p2;
  document.getElementById('syl-conc').innerHTML = item.conc;
  document.getElementById('syl-scope-diagram').innerHTML = item.scope;
  document.getElementById('syl-note').textContent = item.note;

  [0, 1, 2].forEach((i) => {
    const btn = document.getElementById(`syl-btn-${i}`);
    btn.setAttribute('aria-pressed', String(i === presetIdx));
    if (i === presetIdx) {
      btn.className = 'syl-btn px-2.5 py-2 text-xs font-mono border border-accent bg-accent text-white rounded transition';
    } else {
      btn.className = 'syl-btn px-2.5 py-2 text-xs font-mono border border-hairline bg-paper text-ink hover:border-accent rounded transition';
    }
  });
}

// Interaktywny symulator Walca Schodkowego Leibniza (Staffelwalze) na Slajdzie 6
let drumDigit = 4;
let drumTurns = 0;
let drumTotal = 0;

function renderSteppedDrum() {
  const btnContainer = document.getElementById('drum-digit-buttons');
  if (!btnContainer.children.length) {
    btnContainer.innerHTML = Array.from({ length: 10 }, (_, d) => {
      return `
        <button
          type="button"
          onclick="selectDrumDigit(${d})"
          class="py-1 text-xs font-mono rounded border transition"
        >
          ${d}
        </button>
      `;
    }).join('');
  }

  for (const button of btnContainer.children) {
    button.setAttribute('aria-pressed', String(Number(button.textContent) === drumDigit));
  }

  const teethContainer = document.getElementById('drum-teeth-container');
  if (teethContainer) {
    // 9 zębów walca o rosnącej długości; ząb i (1..9) zazębia się z kółkiem odbiorczym, gdy i <= drumDigit
    teethContainer.innerHTML = Array.from({ length: 9 }, (_, idx) => {
      const toothNum = idx + 1;
      const isEngaged = toothNum <= drumDigit;
      const widthPct = toothNum * 10;
      return `
        <div class="flex items-center gap-2 font-mono text-[10px]">
          <span class="w-12 text-muted">Ząb #${toothNum}</span>
          <div class="flex-1 bg-surface rounded h-2.5 overflow-hidden relative border border-hairline">
            <div
              class="h-full transition-all duration-300 ${
                isEngaged ? 'bg-accent' : 'idle-tooth'
              }"
              style="width: ${widthPct}%"
            ></div>
          </div>
          <span class="w-20 text-right ${isEngaged ? 'text-accent font-semibold' : 'text-muted'}">
            ${isEngaged ? '● zazębiony' : '○ mija kółko'}
          </span>
        </div>
      `;
    }).join('');
  }

  const gearLabel = document.getElementById('drum-gear-label');
  if (gearLabel) {
    gearLabel.textContent = `Pozycja kółka: cyfra ${drumDigit} (zazębia ${drumDigit} z 9 zębów)`;
  }

  document.getElementById('drum-stat-digit').textContent = String(drumDigit);
  document.getElementById('drum-stat-turns').textContent = String(drumTurns);
  document.getElementById('drum-stat-total').textContent = `${drumTotal} (${drumDigit} × ${drumTurns})`;
}

function selectDrumDigit(digit) {
  drumDigit = digit;
  drumTurns = 0;
  drumTotal = 0;
  renderSteppedDrum();
}

function crankSteppedDrum() {
  drumTurns += 1;
  drumTotal += drumDigit;
  renderSteppedDrum();
}

function resetSteppedDrum() {
  drumTurns = 0;
  drumTotal = 0;
  renderSteppedDrum();
}

// Symulator Taśmy Maszyny Turinga na Slajdzie 8 (ruch w LEWO i w PRAWO)
const initialTape = ['1', '1', '0', '1', '0'];
let tapeData = [...initialTape];
let headPos = 1; // D2
let tmState = 'q₀';
let stepCount = 0;

function renderTuringTape() {
  const container = document.getElementById('turing-tape-container');
  if (!container) return;
  const program = [tmState, ...['0', '1'].map(bit => {
    const [, delta] = transitions[tmState][bit];
    return `${bit}→${1 - Number(bit)},${delta < 0 ? 'L' : 'P'}`;
  })];
  container.innerHTML = [...program, ...tapeData]
    .map((cell, idx) => {
      const dataIndex = idx - program.length;
      const isProgram = dataIndex < 0;
      const isHead = dataIndex === headPos;
      return `
        <div class="tape-cell p-2.5 rounded border text-center relative ${
          isHead
            ? 'active-cell font-bold text-accent'
            : isProgram
            ? 'border-accent bg-paper text-muted text-xs'
            : 'border-hairline bg-paper text-ink'
        }">
          <span class="block text-[9px] text-muted mb-0.5">${isProgram ? 'KOD' : `D${dataIndex + 1}`}</span>
          <span>${cell}</span>
          ${isHead ? '<span class="block text-[10px] text-accent mt-0.5">▲</span>' : '<span class="block text-[10px] opacity-0 mt-0.5">▲</span>'}
        </div>
      `;
    })
    .join('');
}

// Przejście określa nowy stan i kierunek. Każdy wykonany krok odwraca bit.
const transitions = {
  'q₀': { '0': ['q₁', -1], '1': ['q₀', 1] },
  'q₁': { '0': ['q₀', 1], '1': ['q₀', -1] },
};

function moveTuringHead(delta) {
  const target = headPos + delta;
  if (target < 0 || target >= tapeData.length) {
    const edge = delta < 0 ? 'lewa' : 'prawa';
    document.getElementById('tm-action-label').textContent =
      `Stop — ${edge} granica danych. Przesuń głowicę ręcznie lub użyj resetu.`;
    return false;
  }
  headPos = target;
  return true;
}

function displayTuringMove(delta, action) {
  const direction = delta < 0 ? 'w lewo (←)' : 'w prawo (→)';
  document.getElementById('tm-state-label').textContent =
    `Stan ${tmState} · Krok #${stepCount} · Komórka D${headPos + 1}`;
  document.getElementById('tm-action-label').textContent = `${action} · Ruch ${direction}`;
  renderTuringTape();
}

function stepTuringProgram() {
  const origin = headPos;
  const bit = tapeData[origin];
  const [state, delta] = transitions[tmState][bit];
  if (!moveTuringHead(delta)) return;
  tapeData[origin] = bit === '1' ? '0' : '1';
  tmState = state;
  stepCount++;
  displayTuringMove(delta, `Zapisano ${tapeData[origin]} w D${origin + 1}`);
}

function manualTuringMove(delta) {
  if (moveTuringHead(delta)) displayTuringMove(delta, 'Sterowanie ręczne');
}

// Ręczna zmiana bitu pod głowicą
function flipTuringBit() {
  const currentVal = tapeData[headPos];
  const inverted = currentVal === '1' ? '0' : '1';
  tapeData[headPos] = inverted;
  document.getElementById('tm-action-label').textContent = `Nadpisano komórkę D${headPos + 1}: '${currentVal}' → '${inverted}'`;
  renderTuringTape();
}

function resetTuringMachine() {
  tapeData = [...initialTape];
  headPos = 1;
  tmState = 'q₀';
  stepCount = 0;
  document.getElementById('tm-state-label').textContent = 'Stan q₀ · Komórka D2';
  document.getElementById('tm-action-label').textContent = 'Gotowa do ruchu w lewo (←) lub w prawo (→)';
  renderTuringTape();
}

// Przełącznik Gry w naśladowanie na Slajdzie 9 (Kobieta (B) w grze klasycznej vs Człowiek (B) w Teście Turinga)
function setImitationMode(mode) {
  const btnHuman = document.getElementById('turing-mode-human');
  const btnMachine = document.getElementById('turing-mode-machine');
  const actorA = document.getElementById('room-a-actor');
  const goalA = document.getElementById('room-a-goal');
  const actorB = document.getElementById('room-b-actor');
  const goalB = document.getElementById('room-b-goal');
  const judgeQ = document.getElementById('judge-question');

  btnHuman.setAttribute('aria-pressed', String(mode === 'human'));
  btnMachine.setAttribute('aria-pressed', String(mode === 'machine'));
  if (mode === 'human') {
    btnHuman.className = 'px-3 py-2 text-xs font-mono border border-accent bg-accent text-white rounded transition';
    btnMachine.className = 'px-3 py-2 text-xs font-mono border border-hairline bg-paper text-ink rounded transition';
    actorA.textContent = 'Mężczyzna (A)';
    goalA.textContent = 'Cel: zmylić Sędziego C';
    actorB.textContent = 'Kobieta (B)';
    goalB.textContent = 'Cel: pomóc Sędziemu C';
    judgeQ.textContent = 'Rozstrzyga na podstawie rozmowy tekstowej: który z graczy to Mężczyzna (A), a który to Kobieta (B)?';
  } else {
    btnMachine.className = 'px-3 py-2 text-xs font-mono border border-accent bg-accent text-white rounded transition';
    btnHuman.className = 'px-3 py-2 text-xs font-mono border border-hairline bg-paper text-ink rounded transition';
    actorA.textContent = 'Maszyna (A)';
    goalA.textContent = 'Cel: przekonać Sędziego C, że jest człowiekiem';
    actorB.textContent = 'Człowiek (B)';
    goalB.textContent = 'Cel: pomóc Sędziemu C';
    judgeQ.textContent = 'Turing: Co się stanie, gdy rolę osoby A przejmie maszyna? Czy Sędzia C odróżni Maszynę (A) od Człowieka (B)?';
  }
}

renderSteppedDrum();
renderTuringTape();
