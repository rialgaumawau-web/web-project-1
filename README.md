# Real Lab – Fitness & Calorie Tracking Platform

**Course:** INFR3120 – Web Application Development (Ontario Tech University)
**Live site (Render):** https://web-project-1-part2.onrender.com
**GitHub repository:** https://github.com/rialgaumawau-web/web-project-1.git

Real Lab is a web application that helps users estimate their daily calorie needs, choose a fitness goal, and manage all of their fitness profiles (create, view, edit and delete) in one dashboard.

---

## Features

- **Home page** – landing page with logo, short description and quick links.
- **Calorie calculator (Create)** – enter a name, weight (kg) and goal (Weight Loss / Maintain Weight / Weight Gain) to get an estimated daily calorie amount; the profile is saved to MongoDB.
- **Dashboard (Read)** – table of all saved profiles, with an empty-state message when there are none.
- **Edit profile (Update)** – change a profile's name, weight or goal; calories are recalculated automatically.
- **Delete profile (Delete)** – confirmation page before a profile is permanently removed.
- **Shared layout** – one navbar and one footer reused on every page (including the error page), with the current page highlighted.
- **Responsive design** – works on desktop, tablet and phone (the navbar collapses into a menu).
- **Custom error page** – friendly 404 / 500 page; invalid profile ids show the error page instead of crashing the server.
- *Login / logout (authentication) is being added by the team.*

## Technologies Used

| Area | Technology |
|------|-----------|
| Runtime | Node.js (20.19 or newer) |
| Server framework | Express 4 |
| Database | MongoDB with Mongoose 9 |
| Templating | EJS (with shared partials) |
| Styling | Bootstrap 5.3, Bootstrap Icons, custom CSS (`public/stylesheets/style.css`), Inter font |
| Config | dotenv (`.env` file) |
| Logging | Morgan |
| Hosting | Render (database on MongoDB Atlas) |
| Version control | Git & GitHub |

## Project Structure

```
web-project-1/
├── app.js                  # Express app setup (middleware, DB connection, routes, error handler)
├── bin/www                 # Starts the HTTP server (uses PORT from the environment)
├── config/database.js      # Connects to MongoDB using DB_CONNECTION
├── models/profile.js       # Mongoose Profile schema (name, weight, goal, calories)
├── routes/
│   ├── index.js            # /, /calculator, /dashboard, /edit/:id, /delete/:id
│   └── users.js
├── views/
│   ├── partials/
│   │   ├── header.ejs      # <head> + shared navbar
│   │   └── footer.ejs      # shared footer + scripts
│   ├── index.ejs
│   ├── calculator.ejs
│   ├── dashboard.ejs
│   ├── edit.ejs
│   ├── delete.ejs
│   └── error.ejs
├── public/
│   ├── images/             # logo
│   └── stylesheets/style.css
├── .env.example            # template for the .env file
├── TESTING.md              # test cases and results
├── package.json
└── README.md
```

## Installation & Setup (run locally)

**Requirements:** [Node.js](https://nodejs.org) 20.19 or newer, Git, and a MongoDB database (a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster works).

```bash
# 1. Clone the repository
git clone <repository-url>
cd web-project-1

# 2. Install dependencies
npm install

# 3. Create your .env file from the template and add your MongoDB connection string
cp .env.example .env        # on Windows: copy .env.example .env
#    then edit .env and set DB_CONNECTION=...

# 4. Start the server
npm start
```

I open **http://localhost:3000** in my browser and the terminal should print `MongoDB Connected`.

### Environment variables

| Variable | Purpose |
|----------|---------|
| `DB_CONNECTION` | MongoDB connection string (required) |
| `PORT` | Port to listen on (Render sets this automatically; defaults to 3000) |

The `.env` file is listed in `.gitignore` and must never be committed.

## Deployment on Render

1. Push the project to GitHub (make sure `.env` is **not** in the repository).
2. In MongoDB Atlas, allow Render to connect: **Network Access → Add IP Address → Allow access from anywhere (0.0.0.0/0)**.
3. On [render.com](https://render.com): **New + → Web Service** → connect the GitHub repository.
4. Use these settings:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance type:** Free
5. In the **Environment** tab, add `DB_CONNECTION` with your MongoDB connection string.
6. Click **Create Web Service**. Every `git push` to the main branch redeploys automatically.
7. Open the `.onrender.com` URL and run through the deployed checklist in `TESTING.md`.

*Note: on the free plan the site "sleeps" after inactivity, so the first load can take about 30–60 seconds.*

## Testing

All manual test cases (Create, Read, Update, Delete, login/logout, UI and responsive checks) and their results are documented in [`TESTING.md`](TESTING.md).

## Team Roles

| Role | Responsibility |
|------|---------------|
| Role 3 – UI, Deployment & Documentation | Bootstrap styling, shared navbar/footer, Render deployment, README, GitHub organisation, merge-conflict clean-up, testing |
## 4. Authentication and Security

**Tester:** Role 1 (Authentication and Security)

**Testing environment:** Local application using a temporary MongoDB database.

| # | Test | Result |
|---|---|---|
| A1 | User registration | Pass |
| A2 | Login with correct password | Pass |
| A3 | Login with incorrect password | Pass |
| A4 | Logout | Pass |
| A5 | Password hashing | Pass |
| A6 | Session management | Pass |
| A7 | Protected edit and delete routes | Implemented |
| A8 | Login and logout navigation | Implemented |
| A9 | Login rate limiting | Pass |
| A10 | CSRF protection | Pass |
| A11 | JavaScript syntax checks | Pass |
| A12 | Security audit | 0 vulnerabilities reported |
| A13 | Duplicate email prevention | Implemented |
| A14 | Password confirmation | Implemented |
| A15 | Cloud database testing | Pending |

### Security Features

- Passwords are hashed using bcrypt.
- Sessions keep users logged in.
- Guests cannot edit or delete profiles.
- Login attempts are limited to 10 every 15 minutes.
- CSRF protection prevents unauthorized form submissions.
- Database credentials are stored in environment variables.

### Limitations

Testing was completed using a temporary MongoDB database. Testing with the team's cloud database is still pending.

Currently, logged-in users can edit or delete any profile. Individual profile ownership has not been added.

Features marked as implemented still require final test confirmation.

## Credits

- Logo generated with AI.
- [Bootstrap](https://getbootstrap.com/), [Bootstrap Icons](https://icons.getbootstrap.com/) and [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter) via CDN.
- Code used from Class
