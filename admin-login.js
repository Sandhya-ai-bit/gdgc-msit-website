
const SUPABASE_URL = "https://wtwwhvjoqgefbkvsfagx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OaEDQvvNvYH930n12pKCog_6vUtbDVe";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

const adminLoginForm = document.getElementById("admin-login-form");
const adminLoginMessage = document.getElementById("admin-login-message");

adminLoginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    adminLoginMessage.textContent = "Verifying admin credentials...";

    const { data, error } =
        await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

    if (error) {
        adminLoginMessage.textContent = error.message;
        return;
    }

    // Check whether the logged-in user is an admin
    if (data.user.app_metadata?.role !== "admin") {
        await supabaseClient.auth.signOut();

        adminLoginMessage.textContent =
            "Access denied. Admins only.";

        return;
    }

    // Redirect authorised admin
    window.location.href = "admin.html";
});
