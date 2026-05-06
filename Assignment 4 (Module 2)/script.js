/* Lashed by Liyah - Inventory Logic */
const inventory = [
    { id: 1, name: "Signature Classic Set", cat: "Service", price: 100, img: "classic.jpg" },
    { id: 2, name: "Wispy Hybrid Set", cat: "Service", price: 130, img: "hybrid.jpg" },
    { id: 4, name: "Lash Fill-In", cat: "Service", price: 60, img: "fill.jpg" },
    { id: 5, name: "Liyah's Fast-Dry Glue", cat: "Supply", price: 30, img: "glue.jpg" },
    { id: 6, name: "Glue Shaker Pro", cat: "Supply", price: 45, img: "glue_shaker.jpg" },
    { id: 7, name: "Pro Isolation Tweezers", cat: "Supply", price: 15, img: "isolation_tweezers.jpg" },
    { id: 8, name: "90 Degree Volume Tweezers", cat: "Supply", price: 20, img: "90_tweezers.jpg" },
    { id: 9, name: "Nano Lash Fan", cat: "Supply", price: 20, img: "lash_fan.jpg" },
    { id: 10, name: "Heart-Shaped Lash Mirror", cat: "Supply", price: 12, img: "lash_mirror.jpg" },
    { id: 11, name: "Adjustable Lash Light", cat: "Equipment", price: 120, img: "lash_light.jpg" },
];

function loadProducts() {
    const grid = document.getElementById('product-display');
    if (!grid) return;

    grid.innerHTML = "";

    inventory.forEach(item => {
        grid.innerHTML += `
            <div class="card">
                <img src="${item.img}" alt="${item.name}" style="width:100%; height:200px; object-fit:cover; border-radius:4px;">
                <h4 style="margin: 15px 0 5px 0;">${item.name}</h4>
                <p style="font-size: 0.8rem; color: #666;">${item.cat}</p>
                <p style="font-weight: bold; color: #1A1A1B;">$${item.price.toFixed(2)}</p>
                <a href="details.html?id=${item.id}" class="btn" style="font-size:0.7rem; padding: 8px 15px;">View Details</a>
            </div>
        `;
    });
}

function applyDiscount() {
    const code = document.getElementById('coupon-input').value.trim();
    const msg = document.getElementById('coupon-msg');
    if (code.toUpperCase() === "LIYAH10") {
        msg.innerText = "Discount Applied! 10% off your order.";
        msg.style.color = "green";
    } else {
        msg.innerText = "Invalid Coupon Code";
        msg.style.color = "red";
    }
}

window.onload = loadProducts;