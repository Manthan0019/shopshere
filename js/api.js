// API Base URL - Change this if backend is on different host/port
const API_BASE_URL = "http://localhost:8000";

// API Helper Functions
const api = {
    // Products
    getProducts: async () => {
        const response = await fetch(`${API_BASE_URL}/products`);
        return response.json();
    },

    getProduct: async (id) => {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        return response.json();
    },

    createProduct: async (product) => {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });
        return response.json();
    },

    updateProduct: async (id, product) => {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(product)
        });
        return response.json();
    },

    deleteProduct: async (id) => {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: "DELETE"
        });
        return response.json();
    },

    // Cart
    getCart: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
        return response.json();
    },

    getCartTotal: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${userId}/total`);
        return response.json();
    },

    addToCart: async (userId, productId, quantity = 1) => {
        const response = await fetch(`${API_BASE_URL}/cart`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_id: userId,
                product_id: productId,
                quantity: quantity
            })
        });
        return response.json();
    },

    updateCartItem: async (cartId, quantity) => {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: quantity })
        });
        return response.json();
    },

    removeFromCart: async (cartId) => {
        const response = await fetch(`${API_BASE_URL}/cart/${cartId}`, {
            method: "DELETE"
        });
        return response.json();
    },

    clearCart: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/cart/user/${userId}`, {
            method: "DELETE"
        });
        return response.json();
    },

    // Wishlist
    getWishlist: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/wishlist/${userId}`);
        return response.json();
    },

    addToWishlist: async (userId, productId) => {
        const response = await fetch(`${API_BASE_URL}/wishlist`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                user_id: userId,
                product_id: productId
            })
        });
        return response.json();
    },

    removeFromWishlist: async (wishlistId) => {
        const response = await fetch(`${API_BASE_URL}/wishlist/${wishlistId}`, {
            method: "DELETE"
        });
        return response.json();
    },

    // Users
    getUser: async (userId) => {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`);
        return response.json();
    },

    updateUser: async (userId, userData) => {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });
        return response.json();
    }
};

// Error handler
async function handleApiError(error) {
    console.error("API Error:", error);
    showError("API Error: " + error.message);
}
