const products = [
  { name: "React.js Bootcamp", category: "frontend", rating: 5, difficulty: 3 },
  { name: "Advanced CSS", category: "frontend", rating: 4, difficulty: 2 },
  { name: "Node.js Mastery", category: "backend", rating: 4, difficulty: 4 },
  { name: "Python for AI", category: "ai", rating: 5, difficulty: 4 },
  { name: "Soft Skills Training", category: "softskills", rating: 3, difficulty: 1 },
  { name: "Data Structures in Java", category: "backend", rating: 4, difficulty: 5 },
];

const productGrid = document.getElementById("productGrid");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

function renderProducts(items) {
  productGrid.innerHTML = "";
  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Rating: ⭐ ${p.rating}</p>
      <p>Difficulty: ${p.difficulty}/5</p>
      <button onclick="recommend('${p.name}')">Get Recommendation</button>
    `;
    productGrid.appendChild(card);
  });
}

function filterAndSort() {
  let filtered = products.filter(p => categoryFilter.value === "all" || p.category === categoryFilter.value);

  if (sortOption.value === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => a.difficulty - b.difficulty);
  }

  renderProducts(filtered);
}

function recommend(skill) {
  alert(`If you learn ${skill}, also explore Full-Stack development for career growth! 🚀`);
}

categoryFilter.addEventListener("change", filterAndSort);
sortOption.addEventListener("change", filterAndSort);

window.addEventListener("load", filterAndSort);
