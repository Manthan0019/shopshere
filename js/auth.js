function toggleForms() {
    document.getElementById("loginBox").style.display =
        document.getElementById("loginBox").style.display === "none" ? "block" : "none";
    document.getElementById("registerBox").style.display =
        document.getElementById("registerBox").style.display === "none" ? "block" : "none";
}

async function registerUser() {
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (!email || !password || !confirmPassword) {
        showError("Please fill in all fields");
        return;
    }

    if (password !== confirmPassword) {
        showError("Passwords do not match");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters");
        return;
    }

    try {
        console.log("Starting registration for:", email);

        const { data, error } = await window.supabaseClient.auth.signUp({
            email,
            password
        });

        if (error) {
            console.error("Auth signup error:", error);
            showError("Registration failed: " + error.message);
            return;
        }

        console.log("Auth signup successful. User ID:", data.user.id);

        // Create user profile in users table
        console.log("Creating user profile...");
        const { data: profileData, error: profileError } = await window.supabaseClient
            .from("users")
            .insert({
                id: data.user.id,
                email: email,
                full_name: email.split("@")[0]
            })
            .select();

        if (profileError) {
            console.error("Profile creation error:", profileError);
            showError("Profile creation failed: " + profileError.message);
            return;
        }

        console.log("Profile created successfully:", profileData);

        showSuccess("Registration successful! Please log in.");
        document.getElementById("registerEmail").value = "";
        document.getElementById("registerPassword").value = "";
        document.getElementById("confirmPassword").value = "";
        toggleForms();
        document.getElementById("loginEmail").value = email;
    } catch (err) {
        console.error("Registration error:", err);
        showError("Registration failed: " + err.message);
    }
}

async function loginUser() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
        showError("Please enter email and password");
        return;
    }

    try {
        console.log("Attempting login for:", email);

        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            console.error("Login error:", error);
            showError("Login failed: " + error.message);
        } else {
            console.log("Login successful for user:", data.user.id);
            window.location = "index.html";
        }
    } catch (err) {
        console.error("Login error:", err);
        showError("Login failed: " + err.message);
    }
}