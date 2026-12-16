const PRODUCTS = [
  {
    sku: "SK-104",
    title: "Juhtmevabad kõrvaklapid Nord",
    price: 79,
    words: ["kõrvaklapid", "klapid", "headphones", "earphones", "audio", "heli"]
  },
  {
    sku: "SK-209",
    title: "Mehaaniline klaviatuur Compact 65",
    price: 99,
    words: ["klaviatuur", "klava", "keyboard", "keys", "mehaaniline"]
  },
  {
    sku: "SK-312",
    title: "Ergonoomiline hiir Glide",
    price: 45,
    words: ["hiir", "mouse", "pointer", "juhtmevaba"]
  },
  {
    sku: "SK-408",
    title: "USB-C dokkjaam 7-in-1",
    price: 64,
    words: ["dokk", "hub", "adapter", "usbc", "usb-c", "kaabel"]
  },
  {
    sku: "SK-515",
    title: "Lauavalgusti Warm Desk",
    price: 54,
    words: ["lamp", "valgusti", "light", "valgus", "laud"]
  },
  {
    sku: "50032",
    title: "Testtoode 50032 — Studio Hub",
    price: 49,
    words: ["50032", "test", "тест", "hub", "хаб", "tarvik"]
  }
];

const SYNONYMS = {
 headphones: "kõrvaklapid",
  earphones: "kõrvaklapid",
  klapid: "kõrvaklapid",
  "наушники": "kõrvaklapid",
  "уши": "kõrvaklapid",

  keyboard: "klaviatuur",
  klava: "klaviatuur",
  "клавиатура": "klaviatuur",
  "клава": "klaviatuur",

  mouse: "hiir",
  "мышь": "hiir",
  "мышка": "hiir",

  hub: "dokk",
  "хаб": "dokk",
  "переходник": "dokk",

  lamp: "valgusti",
  "лампа": "valgusti",
  "светильник": "valgusti",
  "тест": "50032",
  test: "50032"
};

const input = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const chips = document.getElementById("quickChips");
const suggestionsEl = document.getElementById("suggestions");
const statusEl = document.getElementById("status");
const resultsEl = document.getElementById("results");

function cleanText(str) {
  return str.toLowerCase().trim();
}

// Простое расстояние Левенштейна для подсказок при опечатках
function typoDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[a.length][b.length];
}

function expandQuery(rawQuery) {
  const q = cleanText(rawQuery);
  if (!q) return [];
  const mapped = SYNONYMS[q];
  return mapped ? [q, mapped] : [q];
}

function findProducts(rawQuery) {
  const q = cleanText(rawQuery);
  if (!q) return PRODUCTS;

  const terms = expandQuery(q);

  return PRODUCTS.filter((item) => {
   const skuMatch = cleanText(item.sku).startsWith(q);
   const titleWords = cleanText(item.title).split(/\s+/);
   const titleMatch = terms.some((t) =>
  titleWords.some((tw) => tw.startsWith(t))
);
   const wordMatch = terms.some((t) =>
  item.words.some((w) => cleanText(w).startsWith(t))
);
    return skuMatch || titleMatch || wordMatch;
  });
}

function getDidYouMean(rawQuery) {
  const q = cleanText(rawQuery);
  if (q.length < 3) return null;

  const candidates = [
    ...new Set([
      ...Object.keys(SYNONYMS),
      ...PRODUCTS.flatMap((p) => p.words.map(cleanText))
    ])
  ];

  let best = null;
  let bestScore = Infinity;

 for (const word of candidates) {
    if (word === q || word.startsWith(q)) continue;
    const dist = typoDistance(q, word);
    const maxAllowed = word.length >= 8 ? 2 : 1;
    if (dist > 0 && dist <= maxAllowed && dist < bestScore) {
      bestScore = dist;
      best = word;
    }
  }

  return best;
}

function renderResults(items, rawQuery) {
  const q = rawQuery.trim();
  clearBtn.hidden = q.length === 0;

  if (!q) {
    statusEl.textContent = `Kõik tooted (${items.length})`;
  } else if (items.length > 0) {
    const mapped = SYNONYMS[cleanText(q)];
    statusEl.textContent = mapped
      ? `Tulemusi päringule „${q}“ (sh „${mapped}“): ${items.length}`
      : `Tulemusi päringule „${q}“: ${items.length}`;
  } else {
    statusEl.textContent = `Päringule „${q}“ vasteid ei leitud`;
  }

  if (items.length === 0) {
    resultsEl.innerHTML = `
      <div class="empty">
        Midagi ei leitud. Proovi muud märksõna või klõpsa mõnel kiirvalikul.
      </div>
    `;
    return;
  }

  resultsEl.innerHTML = items
    .map(
      (item) => `
      <article class="card">
        <div>
          <div class="sku">${item.sku}</div>
          <h2>${item.title}</h2>
          <div class="tags">
            ${item.words.slice(0, 3).map((w) => `<span class="tag">${w}</span>`).join("")}
          </div>
        </div>
        <div class="price">${item.price} €</div>
      </article>
    `
    )
    .join("");
}

function renderSuggestions(rawQuery, matches) {
  const q = cleanText(rawQuery);
  if (!q) {
    suggestionsEl.hidden = true;
    suggestionsEl.innerHTML = "";
    return;
  }

  const items = [];
  const suggestion = getDidYouMean(q);

  if (suggestion && matches.length === 0) {
    items.push({
      label: `Kas mõtlesid: „${suggestion}“?`,
      hint: "paranda otsing",
      value: suggestion
    });
  }

  matches.slice(0, 3).forEach((p) => {
    items.push({
      label: p.title,
      hint: `${p.sku} · ${p.price} €`,
      value: p.sku
    });
  });
    suggestionsEl.innerHTML = "";
  if (items.length === 0) {
    suggestionsEl.hidden = true;
    return;
  }

  suggestionsEl.hidden = false;
  suggestionsEl.innerHTML = items
    .map(
      (s) => `
      <button type="button" class="suggestion-item" data-val="${s.value}">
        <span>${s.label}</span>
        <small>${s.hint}</small>
      </button>
    `
    )
    .join("");
}

function runSearch(value) {
  const matches = findProducts(value);
  renderResults(matches, value);
  renderSuggestions(value, matches);
}

input.addEventListener("input", (e) => runSearch(e.target.value));

clearBtn.addEventListener("click", () => {
  input.value = "";
  runSearch("");
  input.focus();
});

chips.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-q]");
  if (!btn) return;
  input.value = btn.dataset.q;
  runSearch(input.value);
});

suggestionsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-val]");
  if (!btn) return;
  input.value = btn.dataset.val;
  runSearch(input.value);
});

runSearch("");