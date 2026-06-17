checkAuth().then(() => loadWishlist());

async function loadWishlist() {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError || !user) throw authError;

        const { data, error } = await window.supabaseClient
            .from("wishlist")
            .select(`
                id,
                products(
                    id,
                    name,
                    price,
                    image
                )
            `)
            .eq("user_id", user.id);

        if (error) throw error;

        const div = document.getElementById("wishlist");
        div.innerHTML = "";

        if (!data || data.length === 0) {
            div.innerHTML = "<p style='text-align: center;'>Your wishlist is empty</p>";
            return;
        }

        const container = document.createElement("div");
        container.className = "product-grid";

        data.forEach(item => {
            container.innerHTML += `
            <div class="card">
                <img src="${item.products.image}" alt="${item.products.name}">
                <h3>${item.products.name}</h3>
                <p>₹${item.products.price}</p>
                <button onclick="addToCart(${item.products.id})" style="background: #16a34a;">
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

        const { error } = await window.supabaseClient
            .from("cart")
            .insert({
                user_id: user.id,
                product_id: productId,
                quantity: 1
            });

        if (error) throw error;

        showSuccess("Added to Cart!");
    } catch (error) {
        console.error("Error adding to cart:", error);
        showError("Failed to add to cart: " + error.message);
    }
}

async function removeFromWishlist(wishlistId) {
    try {
        const { error } = await window.supabaseClient
            .from("wishlist")
            .delete()
            .eq("id", wishlistId);

        if (error) throw error;

        showSuccess("Removed from wishlist!");
        await loadWishlist();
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
