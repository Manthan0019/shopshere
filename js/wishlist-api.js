// This version uses FastAPI backend instead of direct Supabase calls
checkAuth().then(() => loadWishlist());

async function loadWishlist() {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError || !user) throw authError;

        const wishlistItems = await api.getWishlist(user.id);

        const div = document.getElementById("wishlist");
        div.innerHTML = "";

        if (!wishlistItems || wishlistItems.length === 0) {
            div.innerHTML = "<p style='text-align: center;'>Your wishlist is empty</p>";
            return;
        }

        const container = document.createElement("div");
        container.className = "product-grid";

        wishlistItems.forEach(item => {
            container.innerHTML += `
            <div class="card">
                <img src="${item.products?.image}" alt="${item.products?.name}">
                <h3>${item.products?.name}</h3>
                <p>₹${item.products?.price}</p>
                <button onclick="addToCart(${item.products?.id})" style="background: #16a34a;">
                Add to Cart
                </button>
                <button onclick="removeFromWishlist(${item.id})" style="background: #dc2626;">
                Remove
                </button>
            </div>
            `;
        });

        div.appendChild(container);
    } catch (error) {
        console.error("Error loading wishlist:", error);
        showError("Failed to load wishlist: " + error.message);
    }
}

async function addToCart(productId) {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError || !user) throw authError;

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

async function removeFromWishlist(wishlistId) {
    try {
        const result = await api.removeFromWishlist(wishlistId);

        if (result.detail) {
            showError("Failed to remove item: " + result.detail);
        } else {
            showSuccess("Removed from wishlist!");
            await loadWishlist();
        }
    } catch (error) {
        console.error("Error removing from wishlist:", error);
        showError("Failed to remove item: " + error.message);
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
