document.addEventListener("DOMContentLoaded", function() {
    // 1. Load Components
    loadComponent('header-placeholder', 'components/header.html');
    loadComponent('footer-placeholder', 'components/footer.html');

    // 2. Real Product Images (Unsplash se)
    const products = [
        { id: 1, name: "Smart Watch", price: "Rs 5000", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80" },
        { id: 2, name: "Wireless Buds", price: "Rs 3900", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80" },
        { id: 3, name: "Premium Shoes", price: "Rs 19000", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
        { id: 4, name: "Classic Camera", price: "Rs 47000", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80" }
    ];

    const container = document.getElementById('product-container');
    
    if (container) {
        container.innerHTML = ""; // Container clear karein
        products.forEach(p => {
            container.innerHTML += `
                <div class="col-lg-3 col-md-6 col-sm-12 mb-4">
                    <div class="card product-card h-100 shadow-sm border-0">
                        <div class="position-relative">
                            <img src="${p.img}" 
                                 class="card-img-top lazy-img" 
                                 alt="${p.name}" 
                                 style="height: 250px; object-fit: cover;"
                                 onerror="this.src='https://via.placeholder.com/300?text=Image+Error'">
                        </div>
                        <div class="card-body text-center">
                            <h5 class="card-title h6 fw-bold">${p.name}</h5>
                            <p class="text-primary fw-bold">${p.price}</p>
                            <button class="btn btn-dark btn-sm w-100 rounded-pill">Add to Cart</button>
                        </div>
                    </div>
                </div>
            `;
        });
    }
});

async function loadComponent(id, path) {
    try {
        const res = await fetch(path);
        const data = await res.text();
        document.getElementById(id).innerHTML = data;
    } catch (e) {
        console.error("Component load error:", e);
    }
}