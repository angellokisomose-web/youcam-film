const heroItems = [
  {
    title: "Kampala Midnight",
    year: "2026",
    type: "Movie",
    vj: "vj junior",
    image: "https://images.unsplash.com/photo-1518929458119-e5bf444c30f4?auto=format&fit=crop&w=1800&q=80",
    description:
      "A fearless boda rider and a radio host uncover a citywide plot before sunrise in this tense Luganda action thriller."
  },
  {
    title: "Echoes of the Lake",
    year: "2025",
    type: "Movie",
    vj: "vj emmy",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80",
    description:
      "When a family secret returns from the islands, two sisters must choose between old loyalty and a new life."
  },
  {
    title: "The Last Signal",
    year: "2025",
    type: "Series",
    vj: "vj icep",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=1800&q=80",
    description:
      "A missing phone call, a vanished detective, and a trail of clues pull a young tech team into dangerous territory."
  }
];

const movies = [
  ["The Angry Birds Movie 2", "2019", "vj junior", "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?auto=format&fit=crop&w=600&q=80", "popular"],
  ["Coco Nights", "2017", "vj kevo", "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80", "popular"],
  ["Cleaner", "2025", "vj junior", "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=600&q=80", "latest"],
  ["Straw", "2025", "vj soul", "https://images.unsplash.com/photo-1525943837830-6e0f3fdc6d95?auto=format&fit=crop&w=600&q=80", "latest"],
  ["Mortal Engines", "2018", "vj junior", "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80", "popular"],
  ["The Prosecutor", "2024", "vj junior", "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80", "latest"],
  ["Sweethearts", "2024", "vj junior", "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80", "latest"],
  ["Good Will Hunting", "1997", "vj ulio", "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=600&q=80", "popular"],
  ["Normal", "2026", "vj junior", "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=600&q=80", "latest"],
  ["Wish You Were Here", "2025", "vj junior", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80", "latest"]
];

const series = [
  ["Money Heist", "S4 E8", "vj junior", "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"],
  ["Westworld", "S1 E10", "vj tonny", "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=600&q=80"],
  ["The Scarecrow", "S1 E14", "vj nelly", "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=600&q=80"],
  ["Raising Dion", "S1 E9", "vj tonny", "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=600&q=80"],
  ["Berlin", "S1 E8", "vj junior", "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=600&q=80"],
  ["Perfect Crown", "S1 E16", "vj ivo", "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=80"]
];

const genres = [
  "Documentary", "Action", "Adventure", "Animation", "Comedy", "Crime", "Drama",
  "Science Fiction", "Family", "Fantasy", "History", "Horror", "Mystery", "Romance",
  "Thriller", "Western", "Biography", "Classic", "Sports", "Superhero", "War"
];

const vjs = [
  "vj junior", "vj emmy", "vj icep", "vj ulio", "vj jingo", "vj ivo", "vj shield",
  "vj freddy", "vj soul", "vj little t", "vj light", "vj hd", "vj kevo", "vj tonny"
];

const years = Array.from({ length: 28 }, (_, index) => String(2026 - index));
let activeFilter = "latest";

const heroStage = document.querySelector("#heroStage");
const heroDots = document.querySelector("#heroDots");
const movieGrid = document.querySelector("#movieGrid");
const seriesGrid = document.querySelector("#seriesGrid");
const searchInput = document.querySelector("#searchInput");

function renderHero() {
  heroStage.innerHTML = heroItems
    .map((item, index) => `
      <article class="hero-slide ${index === 0 ? "active" : ""}" style="background-image: url('${item.image}')">
        <div class="hero-copy">
          <div class="meta">
            <span class="pill">${item.year}</span>
            <span class="pill">${item.type}</span>
            <span class="pill">${item.vj}</span>
          </div>
          <h1>${item.title}</h1>
          <p>${item.description}</p>
          <a class="download-btn" href="#trending">Download Now</a>
        </div>
      </article>
    `)
    .join("");

  heroDots.innerHTML = heroItems
    .map((_, index) => `<button class="dot ${index === 0 ? "active" : ""}" data-slide="${index}" aria-label="Show feature ${index + 1}"></button>`)
    .join("");
}

function setHeroSlide(index) {
  document.querySelectorAll(".hero-slide").forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === index);
  });
  document.querySelectorAll(".dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
  });
}

function renderChips(target, list) {
  document.querySelector(target).innerHTML = list
    .map((item, index) => `<button class="chip ${index === 0 ? "active" : ""}" type="button">${item}</button>`)
    .join("");
}

function mediaCard([title, meta, vj, image]) {
  return `
    <article class="poster-card" data-title="${title.toLowerCase()}" data-vj="${vj.toLowerCase()}" data-meta="${meta.toLowerCase()}">
      <div class="poster-art">
        <img src="${image}" alt="${title} poster" loading="lazy">
        <span class="play-badge" aria-hidden="true">&gt;</span>
      </div>
      <div class="poster-info">
        <h3>${title}</h3>
        <p>${meta} - ${vj}</p>
      </div>
    </article>
  `;
}

function renderMovies() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = movies.filter((movie) => {
    const matchesFilter = movie[4] === activeFilter;
    const haystack = `${movie[0]} ${movie[1]} ${movie[2]}`.toLowerCase();
    return matchesFilter && haystack.includes(query);
  });
  movieGrid.innerHTML = filtered.map(mediaCard).join("");
}

function renderSeries() {
  seriesGrid.innerHTML = series.map(mediaCard).join("");
}

document.addEventListener("click", (event) => {
  const dot = event.target.closest(".dot");
  if (dot) {
    setHeroSlide(Number(dot.dataset.slide));
  }

  const tab = event.target.closest(".tab");
  if (tab) {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    activeFilter = tab.dataset.filter;
    renderMovies();
  }

  const chip = event.target.closest(".chip");
  if (chip) {
    chip.parentElement.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
  }
});

document.querySelector("#loginOpen").addEventListener("click", () => {
  document.querySelector("#loginModal").showModal();
});

searchInput.addEventListener("input", renderMovies);

renderHero();
renderChips("#genreDirectory", genres);
renderChips("#vjDirectory", vjs);
renderChips("#yearDirectory", years);
renderMovies();
renderSeries();
