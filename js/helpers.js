async function checkAuth() {
    const { data: { user } } = await window.supabaseClient.auth.getUser();
    if (!user) {
        window.location = "login.html";
        return null;
    }
    return user;
}

async function loadNav() {
    const nav = document.querySelector("nav");
    if (!nav) return;

    const { data: { user } } = await window.supabaseClient.auth.getUser();

    if (!user) {
        window.location = "login.html";
    }
}

function showError(message) {
    alert(message);
}

function showSuccess(message) {
    alert(message);
}
