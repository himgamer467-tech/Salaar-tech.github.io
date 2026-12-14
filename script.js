function esc(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

// ---------- Skills ----------
const skills = ["Web Development", "Mobile Apps", "Solana & EVM dApps", "Web3 Research", "Community Engagement"];
document.getElementById("skills").innerHTML = skills.map(s => '<span class="skill">' + esc(s) + "</span>").join("");

// ---------- Projects ----------
// Add live and repo URLs in `links`, for example:
// links: [{ label: "Live Demo", url: "https://..." }, { label: "GitHub", url: "https://github.com/..." }]
const projects = [
  {
    name: "ARC Hub", icon: "A", status: "In progress",
    short: "A Web3 Super dApp concept for Arc Testnet, with wallet connectivity and on-chain actions.",
    tags: ["Arc Testnet", "USDC", "Wallet", "Web3"],
    about: "ARC Hub is an independent Super dApp project for Circle's Arc Testnet. The goal is to bring useful Web3 tools together in one place, with real wallet connectivity and on-chain interactions.",
    features: [
      "Wallet connection and Arc Testnet network detection",
      "Live balance display",
      "Send, receive and transaction activity",
      "Planned modules include swaps, quests, payments and mini apps"
    ],
    progress: "Early phases focus on wallet connection, network detection, balances, send and receive flows. Features are being developed and tested incrementally.",
    links: []
  },
  {
    name: "Startale Sky Quest", icon: "🎮", status: "Live",
    short: "A retro pixel-art adventure built around 12 Astro community characters, six levels and a global leaderboard.",
    tags: ["Startale", "Soneium", "Game", "Web3"],
    about: "Startale Sky Quest is a community-built pixel platformer created around the Startale community. Players can jump into a retro-style adventure with Astro characters, explore levels, collect Astro Disc Tokens and compete on the leaderboard. It is an independent community project, not an official Startale product.",
    features: [
      "12 Astro characters, each representing members of the community",
      "6 levels with Adventure and Endless Run modes",
      "Astro Disc Token collectibles and a global leaderboard",
      "Play-first experience: wallet connection is optional, not mandatory",
      "A low-cost optional character mint concept for players who want an on-chain collectible"
    ],
    progress: "The game is live as a community project. The core idea is simple: let everyone enjoy the game first, then give interested players an optional Web3 path. Startale wallet connectivity and an affordable optional Astro mint are part of the planned direction; do not treat these as fully shipped until verified in the live game.",
    links: [
      { label: "Play Game", url: "https://startale-sky-quest.vercel.app" },
      { label: "GitHub", url: "https://github.com/himgamer467-tech/STARTALE-SKY-QUEST" }
    ]
  },
  {
    name: "Drop App", icon: "D", status: "In development",
    short: "A mobile-first, AI-powered Web3 Super App built around the Sui ecosystem.",
    tags: ["Sui", "Move", "AI", "Next.js"],
    about: "Drop App is a Sui-based Web3 Super App concept: Everything Web3. One Drop. It brings wallet tools, community activities, mini apps and AI assistance into a single mobile-first experience.",
    features: [
      "Wallet connect, balances, send, receive and transaction history",
      "Swap integration planned around DeepBook V3 Testnet",
      "Daily check-ins, points, missions, referrals and leaderboard",
      "Mini apps, games, developer portal and an AI assistant",
      "Move smart-contract experiments"
    ],
    progress: "The repository includes working local prototypes and test coverage. Several wallet, swap, sign-in and NFT flows still require live Sui Testnet configuration and verification. It is a development project, not a production-ready financial service.",
    links: [
      { label: "GitHub", url: "https://github.com/himgamer467-tech/drop-app" }
    ]
  },
  {
    name: "Dil Chain", icon: "D", status: "Prototype",
    short: "An early EVM-compatible Layer 1 blockchain experiment using Besu and QBFT concepts.",
    tags: ["EVM", "Hyperledger Besu", "QBFT", "Chain ID 7777"],
    about: "Dil Chain is an independent learning and builder project exploring how to design an EVM-compatible blockchain and its supporting developer infrastructure.",
    features: [
      "EVM-compatible network design",
      "Hyperledger Besu and QBFT validator-network configuration",
      "Prototype JSON-RPC endpoint and network configuration",
      "Validation workflows and documentation in GitHub"
    ],
    progress: "Early prototype stage. Chain ID 7777 is a proposed network setting; the public production network and validator infrastructure are not live.",
    links: [
      { label: "GitHub", url: "https://github.com/himgamer467-tech/Dil-Chain-" }
    ]
  },
  {
    name: "Soldot", icon: "S", status: "Built",
    short: "A gamified Solana dApp concept with streaks, tasks and leaderboards.",
    tags: ["Solana", "Next.js", "Prisma", "Wallet Auth"],
    about: "Soldot explores a gamified Solana experience that encourages repeat engagement through streaks, tasks and leaderboards.",
    features: ["Daily streak system", "Task tracking", "Leaderboards", "Wallet-based authentication"],
    links: []
  },
  {
    name: "Fruit Slice", icon: "F", status: "Live",
    short: "A browser fruit-slicing game with an on-chain leaderboard experiment on Story.",
    tags: ["Story Protocol", "Solidity", "Game", "GitHub Pages"],
    about: "Fruit Slice is a browser game experiment that connects gameplay with a Solidity-based score leaderboard on Story.",
    features: ["Playable fruit-slicing game", "On-chain leaderboard experiment", "Browser-based gameplay"],
    links: []
  },
  {
    name: "NovaSphere", icon: "N", status: "Built",
    short: "A dark, futuristic landing-page concept for a Web3 Super App.",
    tags: ["HTML", "CSS", "JavaScript", "UI"],
    about: "NovaSphere is a visual landing-page concept for a Web3 Super App, exploring a dark futuristic interface and responsive layouts.",
    features: ["Dark visual direction", "Responsive layout", "Super App-style sections"],
    links: []
  },
  {
    name: "Notes App", icon: "K", status: "Built",
    short: "A notes-sharing app concept for teachers and students.",
    tags: ["Android", "Kotlin", "Firebase", "React Native"],
    about: "A notes-sharing application concept for teachers and students, with role-based experiences and Firebase-backed features.",
    features: ["Teacher and student roles", "Firebase authentication and Firestore", "Notes sharing and uploads"],
    links: []
  }
];

const grid = document.getElementById("projectGrid");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");

function tagsHtml(tags) {
  return '<div class="tags">' + tags.map(t => '<span class="tag">' + esc(t) + "</span>").join("") + "</div>";
}

projects.forEach((p, idx) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.innerHTML =
    '<div class="project-banner">' + esc(p.icon) + "</div>" +
    '<div class="project-body">' +
    '<span class="status">' + esc(p.status) + "</span>" +
    "<h3>" + esc(p.name) + "</h3>" +
    "<p>" + esc(p.short) + "</p>" +
    tagsHtml(p.tags) +
    '<span class="more">View Details →</span></div>';
  card.addEventListener("click", () => openProject(idx));
  grid.appendChild(card);
});

function openProject(idx) {
  const p = projects[idx];
  let html =
    "<h3>" + esc(p.name) + "</h3>" +
    '<span class="status">' + esc(p.status) + "</span>" +
    "<p>" + esc(p.about) + "</p>" +
    "<h4>Features</h4><ul>" + p.features.map(f => "<li>" + esc(f) + "</li>").join("") + "</ul>";
  if (p.progress) html += "<h4>Progress</h4><p>" + esc(p.progress) + "</p>";
  html += "<h4>Tech</h4>" + tagsHtml(p.tags);
  if (p.links && p.links.length) {
    html += '<div class="modal-links">' + p.links.map(l =>
      '<a target="_blank" rel="noopener" href="' + esc(l.url) + '">' + esc(l.label) + "</a>"
    ).join("") + "</div>";
  }
  modalBody.innerHTML = html;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// ---------- Ecosystems ----------
const ecosystems = [
  {
    name: "Arc",
    desc: "Circle's stablecoin-focused L1 where USDC is the gas token. ARC Hub is built on its testnet.",
    links: [
      ["Portal", "https://portal.arc.io/"],
      ["Community", "https://community.arc.io/home"],
      ["Circle Quickstart", "https://developers.circle.com/stablecoins/quickstart-setup-transfer-usdc-sui"],
      ["X", "https://x.com/arc"]
    ]
  },
  {
    name: "Startale & Soneium",
    desc: "Startale's super app and stablecoin products, plus the Soneium network.",
    links: [
      ["Website", "https://startale.com/en"],
      ["App", "https://startale.com/en/app"],
      ["Startale USD", "https://usd.startale.com/"],
      ["Startale X", "https://x.com/StartaleGroup"],
      ["App X", "https://x.com/startaleapp"],
      ["Soneium X", "https://x.com/soneium"]
    ]
  },
  {
    name: "Astar",
    desc: "Astar Network and AstarFi: portal, explorer, docs, forum and blog.",
    links: [
      ["AstarFi Save", "https://astarfi.com/save"],
      ["Portal", "https://portal.astar.network/astar/assets"],
      ["Subscan", "https://astar.subscan.io/"],
      ["Docs", "https://docs.astar.network/"],
      ["GitHub", "https://github.com/AstarNetwork/Astar"],
      ["Forum", "https://forum.astar.network/"],
      ["Blog", "https://astar.network/blog"],
      ["Astar X", "https://x.com/astarnetwork"],
      ["AstarFi X", "https://x.com/astar_fi"]
    ]
  },
  {
    name: "Resonance",
    desc: "Resonance network with its kitchen game, guide and main site.",
    links: [
      ["Website", "https://rsnc.network"],
      ["Kitchen", "https://play.rsnc.network/kitchen"],
      ["Guide", "https://guide.rsnc.network"],
      ["X", "https://x.com/rsncnetwork"]
    ]
  }
];

const ecoGrid = document.getElementById("ecoGrid");
ecosystems.forEach(e => {
  const c = document.createElement("div");
  c.className = "eco-card";
  c.innerHTML =
    "<h3>" + esc(e.name) + "</h3><p>" + esc(e.desc) + "</p>" +
    '<div class="link-list">' +
    e.links.map(l => '<a target="_blank" rel="noopener" href="' + l[1] + '">' + esc(l[0]) + "</a>").join("") +
    "</div>";
  ecoGrid.appendChild(c);
});

// ---------- Ecosystem Updates (curated, no X widget needed) ----------
// To add an update: copy one object into `updates` and set `eco` to one of the feed ids below.
// Use the real post/article link in `url`.
const feeds = [
  { id: "soneium",  label: "Soneium",      handle: "soneium" },
  { id: "startale", label: "Startale",     handle: "StartaleGroup" },
  { id: "startaleapp", label: "Startale App", handle: "startaleapp" },
  { id: "astar",    label: "Astar",        handle: "astarnetwork" },
  { id: "astarfi",  label: "AstarFi",      handle: "astar_fi" },
  { id: "arc",      label: "Arc",          handle: "arc" },
  { id: "resonance", label: "Resonance",   handle: "rsncnetwork" }
];

const updates = [
  {
    eco: "arc",
    title: "Circle raises $222M in Arc token presale",
    text: "Circle announced a $222M Arc token presale at a $3B fully diluted valuation, with investors including a16z crypto and BlackRock.",
    source: "The Block",
    url: "https://www.theblock.co/amp/post/400709/circle-raises-222m-in-arc-token-presale-at-3b-fdv-from-a16z-crypto-blackrock-and-others-q1-revenue-up-20"
  },
  {
    eco: "astar",
    title: "Astar unveils Evolution Phase 2 roadmap",
    text: "Roadmap update covering Tokenomics 3.0 and a fixed supply model for Astar Network.",
    source: "KuCoin News",
    url: "https://www.kucoin.com/news/flash/astar-network-unveils-evolution-phase-2-roadmap-with-tokenomics-3-0-and-fixed-supply-model"
  },
  {
    eco: "astar",
    title: "Astar Q1 recap",
    text: "Quarterly recap from the official Astar blog.",
    source: "Astar Blog",
    url: "https://astar.network/blog/q1-recap-239"
  },
  {
    eco: "soneium",
    title: "Soneium Rewind 2025",
    text: "Year-in-review post from the official Soneium blog.",
    source: "Soneium Blog",
    url: "https://soneium.org/en/blog/soneium-rewind-2025/"
  },
  {
    eco: "soneium",
    title: "Soneium first quarter of mainnet: wrap-up",
    text: "Wrap-up of the first quarter after the Soneium mainnet launch.",
    source: "Soneium Blog",
    url: "https://soneium.org/en/blog/first-quarter-2025/"
  }
];

const tabs = document.getElementById("xTabs");
const xBox = document.getElementById("xBox");
const xOpen = document.getElementById("xOpen");

function showFeed(feed, btn) {
  document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  xOpen.href = "https://x.com/" + feed.handle;
  xOpen.textContent = "Follow @" + feed.handle + " on X";

  const items = updates.filter(u => u.eco === feed.id);
  let html = "";
  items.forEach(u => {
    html +=
      '<a class="update-card" target="_blank" rel="noopener" href="' + esc(u.url) + '">' +
      '<span class="update-source">' + esc(u.source) + "</span>" +
      "<h3>" + esc(u.title) + "</h3>" +
      "<p>" + esc(u.text) + "</p>" +
      '<span class="more">Read more →</span></a>';
  });
  if (!items.length) {
    html =
      '<div class="update-card empty"><h3>@' + esc(feed.handle) + "</h3>" +
      "<p>Latest posts from " + esc(feed.label) + " are on X. Tap the button below to open the feed.</p></div>";
  }
  xBox.innerHTML = html;
}

feeds.forEach((f, n) => {
  const b = document.createElement("button");
  b.className = "tab";
  b.textContent = f.label;
  b.addEventListener("click", () => showFeed(f, b));
  tabs.appendChild(b);
  if (n === 0) showFeed(f, b);
});
