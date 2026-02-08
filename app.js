/* =========================================================
   app.js — GulzarServices (FINAL)
   - Catalog / filter / search
   - Modal + plan selection + WhatsApp redirect
   - InfoBox (inside modal)
   - Music player (header)
   - iPhone modal scroll lock fix
   ========================================================= */

// WhatsApp: +92 337 7270840 -> wa.me uses digits only
const PHONE_WA = "https://wa.me/923377270840";

const DATA = {
  brand: "GulzarServices",
  categories: [
    { key: "all", label: "All" },
    { key: "film", label: "Streaming" },
    { key: "musiqi", label: "Music" },
    { key: "dizayn", label: "Design" },
    { key: "video", label: "Video Edit" },
    { key: "ai", label: "AI" },
    { key: "dil", label: "Language" },
  ],
  products: [
    {
      id: "capcut",
      category: "video",
      title: "CapCut Pro",
      variant: "Private",
      image: "assets/capcut.png",
      badge: "Video",
      desc: "Premium effects, export, and templates.",
      note: "After selecting a duration, WhatsApp will open.",
      currency: "Rs",
      plans: [
        { months: 1, label: "1 month", price: 799 },
        { months: 6, label: "6 months", price: 5499 },
      ],
    },

    // ✅ NETFLIX SCREEN (Private Screen)
    {
      id: "netflix_screen",
      category: "film",
      title: "Netflix Premium (Screen)",
      variant: "Private Screen",
      image: "assets/netflix.png",
      badge: "Streaming",
      desc: "High-quality movies & series. One private screen.",
      note: "Select a plan → Enter your name + 4-digit code → Send on WhatsApp.",
      currency: "Rs",
      plans: [
        { months: 1, label: "1 month", price: 450 },
        { months: 3, label: "3 months", price: 1199 },
        { months: 6, label: "6 months", price: 2399 },
      ],
    },

    // ✅ NETFLIX FULL ACCOUNT (Activated on your Gmail)
    {
      id: "netflix_full",
      category: "film",
      title: "Netflix Premium ",
      variant: "Full Account",
      image: "assets/netflix.png",
      badge: "Streaming",
      desc: "Full Netflix account activated on your own Gmail.",
      note: "We activate it on your own Gmail. Select a plan → Enter your Gmail → Send on WhatsApp.",
      currency: "$",
      plans: [
        { months: 1, label: "1 month", price: 9.99 },
        { months: 3, label: "3 months", price: 26.99 },
        { months: 6, label: "6 months", price: 49.99 },
      ],
    },

    {
      id: "youtube",
      category: "video",
      title: "YouTube Premium",
      variant: "Premium",
      image: "assets/youtube.png",
      badge: "Video",
      desc: "Ad-free YouTube, background play, offline.",
      note: "Currently out of stock.",
      currency: "₼",
      plans: [{ months: 1, label: "Out of stock", price: 0 }],
    },

    {
      id: "spotify",
      category: "music",
      title: "Spotify Premium",
      variant: "Personal",
      image: "assets/spotify.png",
      badge: "Music",
      desc: "Ad-free music + offline listening.",
      note: "Select plan → Enter Gmail + your Spotify password → Send on WhatsApp.",
      currency: "Rs",
      plans: [
        { months: 1, label: "3 month", price: 1650 },
        { months: 3, label: "6 months", price: 2850 },
        { months: 6, label: "12 months", price: 5199 },
      ],
    },

    {
      id: "prime",
      category: "film",
      title: "Prime Video",
      variant: "Personal",
      image: "assets/prime.png",
      badge: "Streaming",
      desc: "Prime Video movies & series.",
      note: "Select plan → Enter Name + 5-digit code (e.g., 12345) → Send on WhatsApp.",
      currency: "Rs",
      plans: [
        { months: 1, label: "1 month", price: 200 },
        { months: 6, label: "6 months", price: 999 },
      ],
    },

    {
      id: "canva",
      category: "dizayn",
      title: "Canva",
      variant: "Pro",
      image: "assets/canva.png",
      badge: "Design",
      desc: "Premium templates, elements & export options.",
      note: "Select plan → Enter Gmail → Send on WhatsApp.",
      currency: "Rs",
      plans: [
        { months: 1, label: "1 month", price: 350 },
        { months: 12, label: "12 months", price: 1599 },
      ],
    },

    {
      id: "chatgpt",
      category: "ai",
      title: "ChatGPT Plus",
      variant: "Plus",
      image: "assets/chatgpt.png",
      badge: "AI",
      desc: "More powerful model + file/image tools.",
      note: "Select plan → Enter Gmail → Send on WhatsApp.",
      currency: "₼",
      plans: [{ months: 1, label: "1 month", price: 11.99 }],
    },

    {
      id: "adobecc",
      category: "dizainer",
      title: "Adobe Creative Cloud",
      variant: "Premium",
      image: "assets/adobe.png",
      badge: "Design",
      desc: "Photoshop, Illustrator and other Adobe apps.",
      note: "WhatsApp opens after choosing a plan.",
      currency: "Rs",
      plans: [
        { months: 1, label: "1 month", price: 1800 },
        { months: 4, label: "4 months", price: 2400 },
      ],
    },
  ],
};

const $ = (id) => document.getElementById(id);
let activeCat = "all";

/* =========================
   🎵 PLAYER
   ========================= */
const PLAYLIST = [
  { title: "Mutlu Bir Son", artist: "Adil Kulalı", src: "assets/music.mp3" },
  { title: "Alkışlar", artist: "Erdem Kinay / Sibel Can", src: "assets/music1.mp3" },
];

let trackIndex = 0;
let isPlaying = false;

function initPlayer() {
  const audio = $("bgAudio");
  const playBtn = $("playBtn");
  const prevBtn = $("prevBtn");
  const nextBtn = $("nextBtn");
  const titleEl = $("trackTitle");
  const subEl = $("trackSub");
  const countEl = $("trackCount");
  const ui = $("playerUI");

  if (!audio || !playBtn || !prevBtn || !nextBtn || !titleEl || !subEl || !countEl || !ui) return;

  function loadTrack(i) {
    const t = PLAYLIST[i];
    if (!t) return;
    audio.src = t.src || "";
    titleEl.textContent = t.title || "—";
    subEl.textContent = t.artist || "";
    countEl.textContent = `${i + 1}/${PLAYLIST.length}`;
  }

  function setUI(on) {
    isPlaying = !!on;
    playBtn.textContent = isPlaying ? "⏸" : "▶️";
    ui.classList.toggle("playing", isPlaying);
  }

  async function togglePlay() {
    try {
      if (!isPlaying) {
        await audio.play();
        setUI(true);
      } else {
        audio.pause();
        setUI(false);
      }
    } catch {
      alert("Audio could not start. On iPhone, it may require a user tap permission.");
    }
  }

  function prev() {
    if (PLAYLIST.length <= 1) return;
    trackIndex = (trackIndex - 1 + PLAYLIST.length) % PLAYLIST.length;
    loadTrack(trackIndex);
    if (isPlaying) audio.play().catch(() => {});
  }

  function next() {
    if (PLAYLIST.length <= 1) return;
    trackIndex = (trackIndex + 1) % PLAYLIST.length;
    loadTrack(trackIndex);
    if (isPlaying) audio.play().catch(() => {});
  }

  playBtn.addEventListener("click", togglePlay);
  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);

  audio.addEventListener("ended", () => {
    if (PLAYLIST.length > 1) next();
    else setUI(false);
  });

  loadTrack(trackIndex);
  setUI(false);

  if (PLAYLIST.length <= 1) {
    prevBtn.style.opacity = ".45";
    nextBtn.style.opacity = ".45";
  }
}

/* =========================
   MODAL SCROLL LOCK (iPhone fix)
   ========================= */
let savedScrollY = 0;

function lockBodyScroll() {
  savedScrollY = window.scrollY || 0;
  document.documentElement.classList.add("modalOpen");
  document.body.classList.add("modalOpen");

  document.body.style.position = "fixed";
  document.body.style.top = `-${savedScrollY}px`;
  document.body.style.left = "0";
  document.body.style.right = "0";
  document.body.style.width = "100%";
}

function unlockBodyScroll() {
  document.body.style.position = "";
  document.body.style.top = "";
  document.body.style.left = "";
  document.body.style.right = "";
  document.body.style.width = "";

  document.documentElement.classList.remove("modalOpen");
  document.body.classList.remove("modalOpen");

  window.scrollTo(0, savedScrollY);
}

/* =========================
   INFO BOX
   ========================= */
const INFO_TEXTS = {
  capcut: {
    title: "🎬 CapCut Pro (Premium)",
    lines: [
      "✨ Premium effects, filters & templates",
      "✅ Export without watermark + HD/4K quality",
      "📌 Account is provided by us (ready to use)",
      "👤 Intended for 1 user",
    ],
  },

  // ✅ Netflix Screen
  netflix_screen: {
    title: "📺 Netflix Premium (Private Screen)",
    lines: [
      "✅ One private screen (personal use)",
      "✅ Works on phone / TV / laptop",
      "✅ High-quality streaming",
      "📌 After choosing plan, enter your Name + 4-digit code and send on WhatsApp",
    ],
  },

  // ✅ Netflix Full Account
  netflix_full: {
    title: "🔐 Netflix Premium (Full Account)",
    lines: [
      "✅ Full Netflix account (not just a screen)",
      "✅ Activated on your own Gmail",
      "✅ You can use it on your devices",
      "📌 We activate it on your Gmail after you send your email on WhatsApp",
    ],
  },

  chatgpt: {
    title: "🤖 ChatGPT Plus (Latest)",
    lines: [
      "✨ Premium features enabled",
      "✅ Access to the strongest/latest AI models",
      "🚀 Faster and more stable usage",
      "📌 We send an invite to your email — accept and activate Plus",
    ],
  },

  canva: {
    title: "🎨 Canva Premium",
    lines: [
      "✅ Premium templates, elements and exports unlocked",
      "📌 We send an invite — accept and upgrade to Premium",
    ],
  },

  duolingo: {
    title: "📚 Duolingo Super",
    lines: [
      "✅ No ads",
      "✅ Unlimited hearts",
      "✅ Mistake review / easy corrections",
      "✅ Faster learning mode",
      "📌 We send a link — you join officially via the link",
    ],
  },

  adobecc: {
    title: "🎨 Adobe Creative Cloud",
    lines: [
      "🎨 Design | Video | Photo | Web — all-in-one!",
      "☁️ Cloud storage: 100 GB",
      "⚡ Firefly credits: 4000",
      "♾️ Unlimited use",
      "✅ Original & reliable",
      "🖥️ Photoshop, Illustrator, Premiere Pro, After Effects, Acrobat, Lightroom, etc.",
      "📌 Account is provided by us (ready)",
    ],
  },

  prime: {
    title: "Amazon Prime Video",
    lines: [
      "✨ Fully personal access — fast, safe, and unlimited streaming!",
      "🧩 Private usage — no sharing.",
    ],
  },

  spotify: {
    title: "Spotify Premium",
    lines: [
      "🎶 Unlimited music — ad-free + offline listening!",
      "✨ Activated on your personal account.",
    ],
  },
};

function renderInfoBox(p) {
  const box = $("mInfoBox");
  if (!box) return;

  const info = INFO_TEXTS[p.id];
  if (!info) {
    box.innerHTML = "";
    box.style.display = "none";
    return;
  }

  const title = esc(info.title || "");
  const items = (info.lines || []).map((x) => `<div class="mInfoLine">${esc(x)}</div>`).join("");

  box.innerHTML = `
    <div class="mInfoHead">${title}</div>
    <div class="mInfoBody">${items}</div>
  `;
  box.style.display = "block";
}

/* =========================
   APP
   ========================= */
function boot() {
  initPlayer();
  buildTabs();
  renderGrid();

  $("q")?.addEventListener("input", renderGrid);
  $("closeModal")?.addEventListener("click", closeModal);

  $("modal")?.addEventListener("click", (e) => {
    if (e.target && e.target.id === "modal") closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function buildTabs() {
  const tabs = $("tabs");
  if (!tabs) return;
  tabs.innerHTML = "";

  DATA.categories.forEach((c) => {
    const el = document.createElement("div");
    el.className = "tab" + (c.key === activeCat ? " active" : "");
    el.textContent = c.label;

    el.onclick = () => {
      activeCat = c.key;
      [...tabs.children].forEach((x) => x.classList.remove("active"));
      el.classList.add("active");
      renderGrid();
    };

    tabs.appendChild(el);
  });
}

function renderGrid() {
  const grid = $("grid");
  if (!grid) return;

  const q = ($("q")?.value || "").trim().toLowerCase();

  const list = DATA.products
    .filter((p) => (activeCat === "all" ? true : p.category === activeCat))
    .filter((p) => {
      if (!q) return true;
      const blob = [p.title, p.desc, p.badge, p.category, p.variant].join(" ").toLowerCase();
      return blob.includes(q);
    });

  grid.innerHTML = list.map((p, idx) => cardHTML(p, idx)).join("");

  grid.querySelectorAll("[data-order]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-order");
      const prod = DATA.products.find((x) => x.id === id);
      if (prod) openModal(prod);
    });
  });
}

function cardHTML(p, idx) {
  const min = getMinPrice(p);
  const cur = p.currency || "₼";
  const showPrice = min != null ? `${formatPrice(min)} ${cur}` : "—";

  return `
    <div class="card" style="animation-delay:${Math.min(idx * 0.03, 0.25)}s">
      <div class="imgWrap">
        <img class="img" src="${esc(p.image)}" alt="" onerror="this.style.opacity='.2'">
        <div class="cornerPrice">${esc(showPrice)}</div>
      </div>

      <div class="pad">
        <div class="topline">
          <h3 class="title">${esc(p.title)}</h3>
          <div class="badge">${esc(p.badge || "Premium")}</div>
        </div>
        <div class="meta">${esc(p.desc || "")}</div>

        <div class="priceRow">
          <button class="btn primary" data-order="${esc(p.id)}" type="button">Order</button>
        </div>
      </div>
    </div>
  `;
}

function openModal(p) {
  const fullName = p.variant ? `${p.title} (${p.variant})` : p.title;

  $("mTitle").textContent = fullName;
  $("mDesc").textContent = p.desc || "";
  $("mInfo").textContent = p.note || "";

  renderInfoBox(p);

  $("mForm").innerHTML = "";
  $("mPlans").innerHTML = "";

  const img = $("mImg");
  img.src = p.image || "";
  img.onerror = () => (img.style.opacity = ".2");

  const box = $("mPlans");
  const plans = Array.isArray(p.plans) ? p.plans : [];

  if (!plans.length) {
    box.innerHTML = `<div class="meta">No plans (confirm on WhatsApp).</div>`;
  } else {
    plans.forEach((pl) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "plan";
      d.innerHTML = `
        <div class="planT">${esc(pl.label || (pl.months + " months"))}</div>
        <div class="planP">${esc(formatPrice(pl.price))} ${esc(p.currency || "₼")}</div>
      `;

      d.addEventListener("click", () => {
        box.querySelectorAll(".plan").forEach((x) => x.classList.remove("active"));
        d.classList.add("active");
        $("mForm").innerHTML = "";

        if (p.id === "youtube") return showOutOfStock();

        // ✅ Netflix rules
        if (p.id === "netflix_screen") return showNameCodeForm(p, pl, 4);
        if (p.id === "netflix_full") return showEmailOnlyForm(p, pl);

        if (p.id === "prime") return showNameCodeForm(p, pl, 5);
        if (p.id === "spotify") return showSpotifyForm(p, pl);
        if (p.id === "duolingo") return showEmailOnlyForm(p, pl);
        if (p.id === "canva") return showEmailOnlyForm(p, pl);
        if (p.id === "chatgpt") return showEmailOnlyForm(p, pl);

        openWhatsApp(p, pl);
      });

      box.appendChild(d);
    });
  }

  $("modal").classList.add("show");
  $("modal").setAttribute("aria-hidden", "false");
  lockBodyScroll();
}

function closeModal() {
  $("modal")?.classList.remove("show");
  $("modal")?.setAttribute("aria-hidden", "true");

  $("mInfo") && ($("mInfo").textContent = "");
  $("mForm") && ($("mForm").innerHTML = "");
  $("mPlans")?.querySelectorAll(".plan")?.forEach((x) => x.classList.remove("active"));

  const infoBox = $("mInfoBox");
  if (infoBox) {
    infoBox.innerHTML = "";
    infoBox.style.display = "none";
  }

  unlockBodyScroll();
}

function showOutOfStock() {
  $("mForm").innerHTML = `
    <div class="mpForm">
      <div class="mpFormTitle">Out of stock</div>
      <div class="mpHint">YouTube Premium is currently unavailable.</div>
    </div>
  `;
}

function showNameCodeForm(p, plan, digits) {
  const { fullName, duration, priceText } = pack(p, plan);

  $("mForm").innerHTML = `
    <div class="mpForm">
      <div class="mpFormTitle">Enter details</div>

      <div class="mpGrid2">
        <div>
          <div class="mpLabel">Name</div>
          <input id="x_name" class="mpInput" placeholder="Example: Ali">
        </div>
        <div>
          <div class="mpLabel">${digits}-digit code</div>
          <input id="x_code" class="mpInput" inputmode="numeric" maxlength="${digits}"
                 placeholder="Example: ${digits === 5 ? "12345" : "2255"}">
        </div>
      </div>

      <button id="x_send" type="button" class="mpBtn">Send on WhatsApp</button>
    </div>
  `;

  $("x_send").onclick = () => {
    const name = ($("x_name")?.value || "").trim();
    const code = ($("x_code")?.value || "").trim();

    if (!name) return alert("Please enter your name.");
    const re = digits === 5 ? /^\d{5}$/ : /^\d{4}$/;
    if (!re.test(code)) return alert(`Please enter a ${digits}-digit code.`);

    const text =
`Hello, I want to order ${fullName}.
Duration: ${duration}
Price: ${priceText}
Name: ${name}
Code: ${code}`;

    window.open(PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
  };
}

function showEmailOnlyForm(p, plan) {
  const { fullName, duration, priceText } = pack(p, plan);

  $("mForm").innerHTML = `
    <div class="mpForm">
      <div class="mpFormTitle">Enter your Gmail</div>

      <div>
        <div class="mpLabel">Gmail</div>
        <input id="e_email" class="mpInput" placeholder="example@gmail.com">
      </div>

      <button id="e_send" type="button" class="mpBtn">Send on WhatsApp</button>
    </div>
  `;

  $("e_send").onclick = () => {
    const email = ($("e_email")?.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Please enter a valid email.");

    const text =
`Hello, I want to order ${fullName}.
Duration: ${duration}
Price: ${priceText}
Gmail: ${email}`;

    window.open(PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
  };
}

function showSpotifyForm(p, plan) {
  const { fullName, duration, priceText } = pack(p, plan);

  $("mForm").innerHTML = `
    <div class="mpForm">
      <div class="mpFormTitle">Spotify details</div>

      <div class="mpGrid2">
        <div>
          <div class="mpLabel">Gmail</div>
          <input id="sp_email" class="mpInput" placeholder="example@gmail.com">
        </div>
        <div>
          <div class="mpLabel">Your Spotify password</div>
          <input id="sp_pass" class="mpInput" placeholder="example password">
        </div>
      </div>

      <button id="sp_send" type="button" class="mpBtn">Send on WhatsApp</button>
    </div>
  `;

  $("sp_send").onclick = () => {
    const email = ($("sp_email")?.value || "").trim();
    const pass = ($("sp_pass")?.value || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return alert("Please enter a valid email.");
    if (pass.length < 3) return alert("Please enter your Spotify password.");

    const text =
`Hello, I want to order ${fullName}.
Duration: ${duration}
Price: ${priceText}
Gmail: ${email}
Spotify password: ${pass}`;

    window.open(PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
  };
}

function openWhatsApp(p, plan) {
  const { fullName, duration, priceText } = pack(p, plan);

  const text =
`Hello, I want to order ${fullName}.
Duration: ${duration}
Price: ${priceText}`;

  window.open(PHONE_WA + "?text=" + encodeURIComponent(text), "_blank");
}

function pack(p, plan) {
  const cur = p.currency || "₼";
  const fullName = p.variant ? `${p.title} (${p.variant})` : p.title;
  const duration = plan?.label || (plan?.months ? `${plan.months} months` : "—");
  const priceText = plan?.price != null ? `${formatPrice(plan.price)} ${cur}` : `— ${cur}`;
  return { fullName, duration, priceText };
}

function getMinPrice(p) {
  const plans = Array.isArray(p.plans) ? p.plans : [];
  const nums = plans.map((x) => Number(x.price)).filter((n) => Number.isFinite(n));
  if (!nums.length) return null;
  return Math.min(...nums);
}

function formatPrice(n) {
  const num = Number(n);
  if (!Number.isFinite(num)) return "—";
  // integers like 450 should show 450, not 450.00
  return Number.isInteger(num) ? String(num) : num.toFixed(2);
}

function esc(s) {
  return String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* START */
boot();