// Interactive 3x3 Synapse! Mini-Demo + Scroll Reveal
(() => {
  const tiles = Array.from(document.querySelectorAll('#mini-board .tile'));
  const statusEl = document.getElementById('demo-status');
  const startBtn = document.getElementById('demo-start-btn');

  let sequence = [];
  let userStep = 0;
  let playing = false;
  let inputLocked = true;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  async function flashTile(idx, ms = 340) {
    const el = tiles[idx];
    if (!el) return;
    el.classList.add('lit');
    await sleep(ms);
    el.classList.remove('lit');
  }

  async function playSequence() {
    inputLocked = true;
    statusEl.textContent = `Observe a sequência (${sequence.length})...`;
    await sleep(380);
    for (const idx of sequence) {
      await flashTile(idx, 360);
      await sleep(160);
    }
    inputLocked = false;
    statusEl.textContent = 'Sua vez! Repita os blocos';
  }

  async function startDemo() {
    if (playing) return;
    playing = true;
    startBtn.disabled = true;
    startBtn.textContent = 'Jogando...';
    sequence = [
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 9),
      Math.floor(Math.random() * 9),
    ];
    userStep = 0;
    await playSequence();
  }

  tiles.forEach((tile) => {
    tile.addEventListener('click', async () => {
      const idx = Number(tile.dataset.idx);
      if (!playing) {
        flashTile(idx, 220);
        return;
      }
      if (inputLocked) return;

      flashTile(idx, 200);
      if (idx === sequence[userStep]) {
        userStep++;
        if (userStep === sequence.length) {
          inputLocked = true;
          if (sequence.length >= 5) {
            statusEl.textContent = 'Mandou bem! ⚡ Memória afiada!';
            playing = false;
            startBtn.disabled = false;
            startBtn.textContent = '↻ Jogar de novo';
          } else {
            statusEl.textContent = 'Boa! +1 bloco...';
            sequence.push(Math.floor(Math.random() * 9));
            userStep = 0;
            await sleep(550);
            await playSequence();
          }
        }
      } else {
        tile.classList.add('wrong');
        setTimeout(() => tile.classList.remove('wrong'), 360);
        statusEl.textContent = 'Ops! Tente de novo 😄';
        playing = false;
        inputLocked = true;
        startBtn.disabled = false;
        startBtn.textContent = '↻ Tentar de novo';
      }
    });
  });

  if (startBtn) {
    startBtn.addEventListener('click', startDemo);
  }

  // Subtle idle animation before user plays
  setInterval(() => {
    if (!playing) {
      const randomIdx = Math.floor(Math.random() * 9);
      flashTile(randomIdx, 260);
    }
  }, 1900);

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
