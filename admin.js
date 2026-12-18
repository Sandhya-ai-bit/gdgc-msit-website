
const SUPABASE_URL = "https://wtwwhvjoqgefbkvsfagx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OaEDQvvNvYH930n12pKCog_6vUtbDVe";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

const adminMessage = document.getElementById("admin-message");
const membersList = document.getElementById("members-list");
const logoutButton = document.getElementById("logout-button");
const adminDashboardContent = document.getElementById("admin-dashboard-content");

async function loadAdminDashboard() {

    // Check whether a user is logged in
    const { data: { user }, error } =
        await supabaseClient.auth.getUser();

    if (error || !user) {
        window.location.href = "admin-login.html";
        return;
    }

    // Check whether the logged-in user is an authorised admin
    if (user.app_metadata?.role !== "admin") {

        await supabaseClient.auth.signOut();

        window.location.href = "admin-login.html";
        return;
    }

    adminMessage.textContent = "Loading members...";

    // Fetch registered members from the database
    const { data: members, error: fetchError } =
        await supabaseClient
            .from("profiles")
            .select(
                "full_name, email, phone, college, department, study_year, domain"
            )
            .order("created_at", { ascending: false });

    if (fetchError) {
        adminMessage.textContent = fetchError.message;
        return;
    }

    // Clear the existing table
    membersList.innerHTML = "";

    // Display registered members
    members.forEach(function (member) {

        const row = document.createElement("tr");

        [
            member.full_name,
            member.email,
            member.phone,
            member.college,
            member.department,
            member.study_year,
            member.domain
        ].forEach(function (value) {

            const cell = document.createElement("td");
            cell.textContent = value || "-";

            row.appendChild(cell);

        });

        membersList.appendChild(row);

    });

    adminMessage.textContent =
        members.length + " registered member(s) found.";

    adminDashboardContent.hidden = false;
    document.querySelector(".register-section").hidden = false;
}

logoutButton.addEventListener("click", async function () {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
        adminMessage.textContent = error.message;
        return;
    }

    window.location.href = "admin-login.html";

});

// Load the admin dashboard
loadAdminDashboard();
