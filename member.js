
const SUPABASE_URL = "https://wtwwhvjoqgefbkvsfagx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OaEDQvvNvYH930n12pKCog_6vUtbDVe";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

async function loadMemberProfile() {

    // Check the logged-in user
    const { data: { user }, error: authError } =
        await supabaseClient.auth.getUser();

    if (authError || !user) {
        window.location.href = "login.html";
        return;
    }

    // Get the member's profile from the database
    const { data: profile, error } = await supabaseClient
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

    if (error || !profile) {
        alert("Unable to load your profile.");
        return;
    }

    // Display profile information
    document.getElementById("member-name").textContent =
        profile.full_name;

    document.getElementById("profile-name").textContent =
        profile.full_name;

    document.getElementById("profile-email").textContent =
        profile.email;

    document.getElementById("profile-college").textContent =
        profile.college || "Not provided";

    document.getElementById("profile-department").textContent =
        profile.department || "Not provided";

    document.getElementById("profile-year").textContent =
        profile.study_year || "Not provided";

    document.getElementById("profile-domain").textContent =
        profile.domain || "Not provided";
}
// Show dashboard after successful profile loading
document.querySelector(".member-dashboard").hidden = false;

// Logout functionality
document.getElementById("logout-button").addEventListener("click", async function () {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        alert(error.message);
        return;
    }

    window.location.href = "login.html";
});

// Load profile when page opens
loadMemberProfile();
