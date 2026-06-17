// This version uses FastAPI backend instead of direct Supabase calls
checkAuth().then(() => loadProducts());

async function loadProducts() {
    try {
        const products = await api.getProducts();

        const container = document.getElementById("products");
        container.innerHTML = "";

        if (!products || products.length === 0) {
            container.innerHTML = "<p style='grid-column: 1/-1; text-align: center; padding: 40px;'>No products available</p>";
            return;
        }

        products.forEach(product => {
            container.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addCart(${product.id})">
                Add Cart
                </button>
                <button onclick="addWishlist(${product.id})" style="background: #7c3aed;">
                Wishlist
                </button>
            </div>
            `;
        });
    } catch (error) {
        console.error("Error loading products:", error);
        showError("Failed to load products: " + error.message);
    }
}

async function addCart(productId) {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError) throw authError;

        const result = await api.addToCart(user.id, productId, 1);

        if (result.detail) {
            showError("Failed to add to cart: " + result.detail);
        } else {
            showSuccess("Added to Cart!");
        }
    } catch (error) {
        console.error("Error adding to cart:", error);
        showError("Failed to add to cart: " + error.message);
    }
}

async function addWishlist(productId) {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError) throw authError;

        const result = await api.addToWishlist(user.id, productId);

        if (result.detail) {
            showError("Failed to add to wishlist: " + result.detail);
        } else {
            showSuccess("Added to Wishlist!");
        }
    } catch (error) {
        console.error("Error adding to wishlist:", error);
        showError("Failed to add to wishlist: " + error.message);
    }
}

async function logout() {
    try {
        const { error } = await window.supabaseClient.auth.signOut();
        if (error) throw error;
        window.location = "login.html";
    } catch (error) {
        showError("Logout failed: " + error.message);
    }
}
