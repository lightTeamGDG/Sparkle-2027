const targetDate = new Date(2027, 0, 1, 0, 0, 0, 0).getTime();

const UNITS = [
  { id: "days", label: "DAYS" },
  { id: "hours", label: "HOUR" },
  { id: "minutes", label: "MIN" },
  { id: "seconds", label: "SEC" }
];

// Constantes de temps pour éviter les calculs répétitifs peu lisibles
const SECOND = 1000;
const MINUTE = SECOND * 60;
const HOUR = MINUTE * 60;
const DAY = HOUR * 24;

const countdownEl = document.getElementById("countdown");
const statusEl = document.getElementById("status-text");
const toggleBtn = document.getElementById("toggle-btn");

const lastValues = { days: null, hours: null, minutes: null, seconds: null };
let isPaused = false;

function buildCards() {
  const cardsMarkup = UNITS.map(({ id, label }) => `
    <div class="flex flex-col items-center">
      <div id="unit-${id}" class="flip-card relative w-full h-36 sm:h-36 md:h-52 lg:h-64 rounded-2xl bg-[#121212] overflow-hidden">
        <div class="card-half card-top bg-[#141414] text-[#d4d4d8]">
          <span class="top-val font-flip text-[5.5rem] sm:text-[8.5rem] md:text-[11rem] lg:text-[13.5rem]">00</span>
        </div>
        <div class="card-half card-bottom bg-[#101010] text-[#d4d4d8]">
          <span class="bottom-val font-flip text-[5.5rem] sm:text-[8.5rem] md:text-[11rem] lg:text-[13.5rem]">00</span>
        </div>
        <div class="card-half card-top-flip bg-[#141414] text-[#d4d4d8] z-20">
          <span class="top-flip-val font-flip text-[5.5rem] sm:text-[8.5rem] md:text-[11rem] lg:text-[13.5rem]">00</span>
        </div>
        <div class="card-half card-bottom-flip bg-[#101010] text-[#d4d4d8] z-10">
          <span class="bottom-flip-val font-flip text-[5.5rem] sm:text-[8.5rem] md:text-[11rem] lg:text-[13.5rem]">00</span>
        </div>
      </div>
      <span class="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base tracking-[0.2em] text-zinc-300 font-normal">
        ${label}
      </span>
    </div>
  `).join("");

  countdownEl.innerHTML = cardsMarkup;
}

// Récupère les éléments DOM d'une carte précise
function getCardElements(id) {
  const card = document.getElementById(`unit-${id}`);
  return {
    topVal: card.querySelector(".top-val"),
    bottomVal: card.querySelector(".bottom-val"),
    topFlip: card.querySelector(".card-top-flip"),
    topFlipVal: card.querySelector(".top-flip-val"),
    bottomFlip: card.querySelector(".card-bottom-flip"),
    bottomFlipVal: card.querySelector(".bottom-flip-val")
  };
}

// Met à jour une carte (et lance l'animation seulement si le chiffre change)
function updateCard(id, value) {
  const nextVal = String(value).padStart(2, "0");
  const prevVal = lastValues[id];

  if (prevVal === nextVal) return;

  const { topVal, bottomVal, topFlip, topFlipVal, bottomFlip, bottomFlipVal } = getCardElements(id);

  // Premier affichage : on remplit directement sans animer
  if (prevVal === null) {
    topVal.textContent = nextVal;
    bottomVal.textContent = nextVal;
    topFlipVal.textContent = nextVal;
    bottomFlipVal.textContent = nextVal;
    lastValues[id] = nextVal;
    return;
  }

  // Prépare les deux faces avant le basculement
  topVal.textContent = nextVal;
  bottomVal.textContent = prevVal;
  topFlipVal.textContent = prevVal;
  bottomFlipVal.textContent = nextVal;

  gsap.killTweensOf([topFlip, bottomFlip]);
  gsap.set(topFlip, { rotationX: 0 });
  gsap.set(bottomFlip, { rotationX: 90 });

  gsap.timeline({
    onComplete: () => {
      bottomVal.textContent = nextVal;
      gsap.set(topFlip, { rotationX: 0 });
      topFlipVal.textContent = nextVal;
    }
  })
    .to(topFlip, { rotationX: -90, duration: 0.22, ease: "power2.in" })
    .to(bottomFlip, { rotationX: 0, duration: 0.28, ease: "power2.out" });

  lastValues[id] = nextVal;
}

// Calcule et affiche le temps restant
function tick() {
  const remaining = Math.max(0, targetDate - Date.now());

  const days = Math.floor(remaining / DAY);
  const hours = Math.floor((remaining % DAY) / HOUR);
  const minutes = Math.floor((remaining % HOUR) / MINUTE);
  const seconds = Math.floor((remaining % MINUTE) / SECOND);

  updateCard("days", days);
  updateCard("hours", hours);
  updateCard("minutes", minutes);
  updateCard("seconds", seconds);

  if (remaining <= 0) {
    statusEl.textContent = "Bonne année 2027 !";
  }
}

// Initialisation
buildCards();
tick();

// Boucle d'animation
setInterval(() => {
  if (!isPaused) tick();
}, SECOND);
