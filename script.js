const products = [
    {
        name: "Stylish Dress",
        description: "High quality fashionable dress.",
        price: "TZS 25,000",
        image: "images/dress.jpg"
    },
    {
        name: "Leather Bag",
        description: "Elegant and durable bag.",
        price: "TZS 40,000",
        image: "images/bag.jpg"
    },
    {
        name: "Samsung 43” TV",
        description: "Smart TV Full HD.",
        price: "TZS 650,000",
        image: "images/tv.jpg"
    }
];

const productList = document.getElementById("productList");

products.forEach(product => {
    const div = document.createElement("div");
    div.classList.add("product-card");

    div.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <div class="product-content">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p class="price">${product.price}</p>
            <a class="whatsapp-btn"
               href="https://wa.me/255624684931?text=Hello I want ${product.name}"
               target="_blank">
               Order on WhatsApp
            </a>
        </div>
    `;

    productList.appendChild(div);
});