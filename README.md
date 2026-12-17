# GDGC MSIT – Community Website

A responsive website developed for **Google Developer Groups on Campus (GDGC), MSIT** as part of the Extended Core Team Recruitment – Round 2 (Web Development Task).

🌐 **Live Website:** https://gdgc-msit-website.netlify.app/  
💻 **GitHub Repository:** https://github.com/Sandhya-ai-bit/gdgc-msit-website

## About the Project

The website introduces students to the GDGC MSIT community, its domains, activities and team. Students interested in joining can register, while authorised administrators can manage and view registered member information through a separate dashboard.

## Features

- Responsive homepage for desktop, tablet and mobile.
- Community information, domains, events and team sections.
- Light and dark mode.
- Member registration and login.
- Member profile page.
- Separate admin login and protected dashboard.
- Admin access to registered member details.
- Supabase authentication and database integration.
- Interactive event carousel featuring workshops, technical sessions, and hackathons.

## System Architecture

<p align="center">
  <img src="images/system-architecture-diagram.png" alt="GDGC MSIT System Architecture" width="700">
</p>

The system has four main parts:

**1. Public Entry**

Visitors can explore the homepage or register for a new account.

**2. Member Portal**

Registered members log in through the member login page. After successful authentication, they are redirected to their member page, where their profile information is loaded.

**3. Admin Portal**

Administrators use a separate login page. The system checks their assigned role before granting dashboard access. Authorised admins can view the registered members.

**4. Supabase Services**

Supabase handles authentication and stores member information in the PostgreSQL `profiles` table.

### How the System Works

- **Registration:** A visitor submits the registration form. Supabase creates their account, and a database trigger automatically creates their profile.
- **Member Login:** Supabase verifies the credentials and creates a session. The member page checks the session and retrieves the member's profile.
- **Admin Login:** The system verifies the account's admin role. If authorised, the admin dashboard fetches and displays registered member profiles.

Row Level Security (RLS) policies help protect profile information and restrict database access.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Page structure |
| CSS3 | Styling and responsiveness |
| JavaScript | Interactions and application logic |
| Supabase Auth | Registration and login |
| PostgreSQL | Member data storage |
| Supabase RLS | Database access control |
| Git & GitHub | Version control |
| Netlify | Deployment |

## Project Structure

```text
gdgc-msit-website/
│
├── index.html
├── style.css
├── script.js
│
├── register.html
├── register.js
├── login.html
├── login.js
├── member.html
├── member.js
│
├── admin-login.html
├── admin-login.js
├── admin.html
├── admin.js
│
├── images/
│   ├── gdgc-logo.png
│   ├── architecture-diagram.webp
│   │
│   └── events/
│       ├── workshops.jpg
│       ├── technical-session.jpg
│       └── hackathon.jpg
│
├── .gitignore
└── README.md
```

## Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/Sandhya-ai-bit/gdgc-msit-website.git
   ```

2. Open the project folder in VS Code.
3. Configure your Supabase project URL and publishable key in the relevant JavaScript files.
4. Open `index.html` using the Live Server extension.

Make sure your Supabase project has the required database table, trigger, RLS policies and authentication settings. Never expose secret or service-role keys in frontend code.

## Deployment

The website is hosted on **Netlify** and connected to GitHub. Changes pushed to the `main` branch are automatically deployed.

---

**Author:** Sandhya Kumari Shaw