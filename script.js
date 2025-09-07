const items = [
  {
    name: "Batter",
    price: 120,
    image: "./image/batter.png",
    category: "veggies",
  },
  {
    name: "Rasgulla",
    price: 200,
    image: "./image/rasgula.png",
    category: "fruits",
  },
  {
    name: "Biscuit",
    price: 10,
    image: "././image/biscuit.png",
    category: "fruits",
  },
  { name: "Oats", price: 90, image: "./image/oats.png", category: "veggies" },
  { name: "Rabdi", price: 400, image: "./image/rabdi.png", category: "fruits" },
  {
    name: "Cheese",
    price: 190,
    image: "./image/cheese.png",
    category: "veggies",
  },
  {
    name: "Muesli",
    price: 500,
    image: "./image/muesli.png",
    category: "fruits",
  },
];

const container = document.getElementById("items-container");
const searchBar = document.getElementById("search-bar");
const sortPrice = document.getElementById("sort-price");
const sortCategory = document.getElementById("sort-category");
// Render function
// function displayItems(filteredItems) {
//   container.innerHTML = "";
//   filteredItems.forEach((item) => {
//     const div = document.createElement("div");
//     div.classList.add("item");
//     const image = document.createElement("img");
//     image.src = item.image;
//     image.alt = item.name;
//     const nameofItem = document.createElement("p");
//     nameofItem.classList.add("name");
//     nameofItem.textContent = item.name;
//     const Price = document.createElement("p");
//     Price.classList.add("price");
//     Price.textContent = `${item.price}`;
//     div.appendChild(image);
//     div.appendChild(nameofItem);
//     div.appendChild(Price);
//     container.appendChild(div);
//   });
// }
function displayItems(filteredItems) {
  container.innerHTML = "";
  filteredItems.forEach((item) => {
    const div = document.createElement("div");
    div.classList.add("item");
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = item.name;
    const Cname = document.createElement("p");
    Cname.classList.add("name");
    Cname.textContent = item.name;
    const Pname = document.createElement("p");
    Pname.classList.add("price");
    Pname.textContent = `${item.price}`;
    div.appendChild(image);
    div.appendChild(Cname);
    div.appendChild(Pname);
    container.appendChild(div); 
  });
}
// Initial load
displayItems(items);
sortPrice.addEventListener("change", () => {
  const val = sortPrice.value;
  let sorted = [...items];
  if (val == "High to Low") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (val == "Low to High") {
    sorted.sort((a, b) => a.price - b.price);
  }
  displayItems(sorted);
});
// Search filter
searchBar.addEventListener("input", () => {
  const searchValue = searchBar.value.toLowerCase();
  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(searchValue)
  );
  displayItems(filtered);
});
sortCategory.addEventListener("change", () => {
  const choosenCategory = sortCategory.value;
  if (choosenCategory === "") {
    displayItems(items);
  } else {
    const sortedCat = items.filter((item) => item.category === choosenCategory);
    displayItems(sortedCat);
  }
});
searchBar.addEventListener("input", applyFilters);
sortCategory.addEventListener("change", applyFilters);
sortPrice.addEventListener("change", applyFilters);
sortCategory.addEventListener("change",()=> {
    const categoryChoosen = sortCategory.value;
    if (categoryChoosen === "") {
        displayItems(items);
    }
    else {
        const SortedCat = items.filter((item) => item.category === choosenCategory);
    
    }
})