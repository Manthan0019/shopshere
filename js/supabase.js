const SUPABASE_URL = "https://omzylptzexwhokxtbkwb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9tenlscHR6ZXh3aG9reHRia3diIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1Njk3MDksImV4cCI6MjA5NzE0NTcwOX0.51Bv87t2-F6AuJ2MmP0nGyRNIxW9ZagKxp7SyAezibI";

if (!window.supabase) {
    window.supabase = window.supabase || {};
}

if (!window.supabaseClient) {
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );
}