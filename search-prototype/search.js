const products = [
  {
    id: 1,
    sku: "50032",
    title: "Stuudiokõrvaklapid Audio-Technica ATH-M50x",
    category: "kõrvaklapid",
    aliases: ["headphones", "kõrvaklapid", "stuudiokõrvaklapid"],
    price: "159.00 €"
  },
  {
    id: 2,
    sku: "50045",
    title: "Juhtmevabad kõrvaklapid Sony WH-CH720N",
    category: "kõrvaklapid",
    aliases: ["headphones", "kõrvaklapid", "wireless"],
    price: "99.00 €"
  },
  {
    id: 3,
    sku: "60011",
    title: "Mehaaniline klaviatuur Keychron K2",
    category: "klaviatuur",
    aliases: ["keyboard", "klaviatuur", "mechanical"],
    price: "115.00 €"
  },
  {
    id: 4,
    sku: "60018",
    title: "Juhtmevaba klaviatuur Logitech MX Keys Mini",
    category: "klaviatuur",
    aliases: ["keyboard", "klaviatuur", "wireless"],
    price: "109.00 €"
  },
  {
    id: 5,
    sku: "70004",
    title: "GAYA Oversized Hoodie Charcoal",
    category: "rõivad",
    aliases: ["hoodie", "pusa", "gaya"],
    price: "69.00 €"
  },
  {
    id: 6,
    sku: "70009",
    title: "GAYA Heavyweight Rugby Shirt Navy",
    category: "rõivad",
    aliases: ["shirt", "särk", "gaya"],
    price: "79.00 €"
  }
];

const categorySynonyms = {
  "kõrvaklapid": "kõrvaklapid",
  "headphones": "kõrvaklapid",
  "klaviatuur": "klaviatuur",
  "keyboard": "klaviatuur"
};

const typoSuggestions = {
  "kõrvaklappid": "kõrvaklapid",
  "korvaklapid": "kõrvaklapid",
  "korvaklappid": "kõrvaklapid",
  "klaviatuuri": "klaviatuur",
  "keybord": "keyboard",
  "headphons": "headphones"
};

const searchInput = document.getElementById("searchInput");
const clearBtn = document.getElementById("clearBtn");
const suggestionBox = document.getElementById("suggestionBox");
const metaInfo = document.getElementById("metaInfo");
const resultsGrid = document.getElementById("resultsGrid");

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderResults(items, query) {
  if (!query) {
    metaInfo.textContent = `Kuvatakse kõik näidistooted (${items.length})`;
  } else {
    metaInfo.textContent = `Leitud tooteid: ${items.length}`;
  }

  if (items.length === 0) {
    resultsGrid.innerHTML = `
      <div class="empty-state">
        <p><strong>Tulemusi ei leitud</strong> päringule „${escapeHtml(query)}“.</p>
        <p>Proovi teist märksõna (nt <em>kõrvaklapid</em>, <em>headphones</em>, <em>klaviatuur</em>, <em>keyboard</em>) või kontrolli artikli numbrit.</p>
      </div>
    `;
    return;
  }

  resultsGrid.innerHTML = items
    .map(
      (item) => `
      <article class="product-card">
        <span class="product-sku">Artikkel: ${escapeHtml(item.sku)}</span>
        <h2 class="product-title">${escapeHtml(item.title)}</h2>
        <p class="product-category">Kategooria: ${escapeHtml(item.category)}</p>
        <p class="product-price">${escapeHtml(item.price)}</p>
      </article>
    `
    )
    .join("");
}

function runSearch(rawValue) {
  const query = rawValue.trim().toLowerCase();
  suggestionBox.innerHTML = "";

  if (!query) {
    renderResults(products, "");
    return;
  }

  if (typoSuggestions[query]) {
    const fixed = typoSuggestions[query];
    suggestionBox.innerHTML = `Kas mõtlesid: <button type="button" class="suggestion-link" id="applySuggestion">${escapeHtml(fixed)}</button>?`;
    document.getElementById("applySuggestion").addEventListener("click", () => {
      searchInput.value = fixed;
      runSearch(fixed);
    });
  }

  const mappedTerm = categorySynonyms[query] || query;

  const exactSkuMatches = products.filter((p) => p.sku.toLowerCase() === query);
  if (exactSkuMatches.length > 0) {
    renderResults(exactSkuMatches, rawValue.trim());
    return;
  }

  const matches = products.filter((p) => {
    const inCategory = p.category.toLowerCase().includes(mappedTerm);
    const inTitle = p.title.toLowerCase().includes(mappedTerm) || p.title.toLowerCase().includes(query);
    const inAliases = p.aliases.some(
      (alias) => alias.toLowerCase() === mappedTerm || alias.toLowerCase() === query
    );
    return inCategory || inTitle || inAliases;
  });

  renderResults(matches, rawValue.trim());
}

searchInput.addEventListener("input", (e) => runSearch(e.target.value));

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  runSearch("");
  searchInput.focus();
});

runSearch("");
