
// Supabase connection
const SUPABASE_URL = "https://wtwwhvjoqgefbkvsfagx.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_OaEDQvvNvYH930n12pKCog_6vUtbDVe";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

// Registration form
const registerForm = document.getElementById("register-form");
const registerMessage = document.getElementById("register-message");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const fullName = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const college = document.getElementById("college").value.trim();
    const department = document.getElementById("department").value.trim();
    const studyYear = document.getElementById("study-year").value;
    const domain = document.getElementById("domain").value;
    const password = document.getElementById("password").value;

    registerMessage.textContent = "Registering...";

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
            data: {
                full_name: fullName,
                phone: phone,
                college: college,
                department: department,
                study_year: studyYear,
                domain: domain
            }
        }
    });

    if (error) {
        registerMessage.textContent = error.message;
        return;
    }

    registerMessage.textContent =
        "Registration submitted! Check your email for a confirmation link if requested.";

    registerForm.reset();
});
