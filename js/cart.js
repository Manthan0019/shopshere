checkAuth().then(() => loadCart());

async function loadCart() {
    try {
        const { data: { user }, error: authError } = await window.supabaseClient.auth.getUser();
        if (authError || !user) throw authError;

        const { data, error } = await window.supabaseClient
            .from("cart")
            .select(`
                id,
                quantity,
                products(
                    id,
                    name,
                    price,
                    image
                )
            `)
            .eq("user_id", user.id);

        if (error) throw error;

        const div = document.getElementById("cart");
        div.innerHTML = "";

        if (!data || data.length === 0) {
            div.innerHTML = "<p style='text-align: center;'>Your cart is empty</p>";
            return;
        }

        const container = document.createElement("div");
        container.className = "product-grid";

        let total = 0;

        data.forEach(item => {
            total += item.products.price * item.quantity;

            container.innerHTML += `
            <div class="card">
                <img src="${item.products.image}" alt="${item.products.name}">
                <h3>${item.products.name}</h3>
                <p>₹${item.products.price}</p>
                <p style="color: #666; font-size: 14px;">Qty: ${item.quantity}</p>
                <button onclick="removeFromCart(${item.id})" style="background: #dc2626;">
                Remove
                </button>
            </div>
            `;
        });

        div.appendChild(container);

        const totalDiv = document.createElement("div");
        totalDiv.style.cssText = "text-align: center; padding: 30px; background: white; margin: 30px; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1);";
        totalDiv.innerHTML = `
            <h2>Total: ₹${total}</h2>
            <button onclick="checkout()" style="background: #16a34a; color: white; padding: 12px 30px; border: none; border-radius: 10px; cursor: pointer; font-size: 16px; margin-top: 15px;">
            Proceed to Checkout
            </button>
        `;
        div.appendChild(totalDiv);
    } catch (error) {
        console.error("Error loading cart:", error);
        showError("Failed to load cart: " + error.message);
    }
}

async function removeFromCart(cartId) {
    try {
        const { error } = await window.supabaseClient
            .from("cart")
            .delete()
            .eq("id", cartId);

        if (error) throw error;

        showSuccess("Removed from cart!");
        await loadCart();
    } catch (error) {
        console.error("Error removing from cart:", error);
        showError("Failed to remove item: " + error.message);
    }
}

async function checkout() {
    showSuccess("Thank you for your order! This is a demo checkout.");
    const { data: { user } } = await window.supabaseClient.auth.getUser();
    await window.supabaseClient.from("cart").delete().eq("user_id", user.id);
    await loadCart();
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
