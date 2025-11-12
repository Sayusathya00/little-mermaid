const products = [
  {id:1, category:'frocks', name:'Floral Frock', price:1990, sizes:['2-3','3-4','4-5'], img:'images/frock1.jpg'},
  {id:2, category:'frocks', name:'Pink Party Frock', price:2490, sizes:['3-4','5-6'], img:'images/frock2.jpg'},
  {id:3, category:'shorts', name:'Denim Shorts', price:990, sizes:['2-3','3-4','4-5'], img:'images/shorts1.jpg'},
  {id:4, category:'tshirts', name:'Cute T-Shirt', price:690, sizes:['2-3','3-4','4-5'], img:'images/tshirt1.jpg'},
];

const grid = document.getElementById("products-grid");

function renderProducts(list) {
  grid.innerHTML = "";
  list.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <div class="card-content">
          <h4>${p.name}</h4>
          <p class="price">Rs. ${p.price}</p>
          <p class="sizes">Sizes: ${p.sizes.join(', ')}</p>
        </div>
      </div>
    `;
  });
}

renderProducts(products);

// Filter by category
document.querySelectorAll("[data-category]").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const cat = e.target.dataset.category;
    renderProducts(products.filter(p => p.category === cat));
  });
});
