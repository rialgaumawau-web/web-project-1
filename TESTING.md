# Real Lab – Application Testing Results

**Tester:** Role 3 (UI, Deployment & Documentation)
**Legend:** ✅ Pass  ❌ Fail  ⏳ Not yet done (do after connecting to your real MongoDB / after deploying / after login is finished)

**How the "local" tests were run:** the routes, views and forms were exercised over HTTP against the running app. In my test environment there was no MongoDB server, so the Profile model was replaced by an in-memory stand-in with the same functions (create / find / findById / findByIdAndUpdate / findByIdAndDelete). This proves the routes, forms and pages work. **Repeat tests 6–9 and 13–16 once with your real MongoDB (`npm start` + `.env`) and mark the "real DB" column.**

## 1. UI / layout

| # | Test | Expected | Result |
|---|------|----------|--------|
| 1 | Home page loads | Logo, hero text, 3 feature cards | ✅ |
| 2 | Logo displays | Logo visible (path fixed to `/images/…`) | ✅ |
| 3 | Navbar on every page | Same navbar on Home, Calculator, Dashboard, Edit, Delete, error | ✅ |
| 4 | Footer on every page | Same footer everywhere | ✅ |
| 5 | Active link highlight | Current page's link highlighted | ✅ |
| 6 | Mobile layout | Navbar collapses, cards stack at 390 px | ✅ |
| 7 | 404 page | `/nope` shows styled error page with "Back to Home" | ✅ |

## 2. CRUD

| # | Test | Steps | Expected | Stand-in DB | Real DB |
|---|------|-------|----------|-------------|---------|
| 8 | **Create** | `/calculator` → Alex, 70 kg, Weight Loss → submit | Result **2100 kcal**, profile saved | ✅ | ⏳ |
| 9 | Create – 2nd profile | Sam, 82 kg, Maintain | **2460 kcal** | ✅ | ⏳ |
| 10 | **Read** | Open `/dashboard` | Both profiles listed with Edit/Delete buttons, "2 total" | ✅ | ⏳ |
| 11 | Read – empty state | Dashboard with no profiles | "No profiles yet" message | ✅ | ⏳ |
| 12 | **Update** – page | Click Edit | Form pre-filled (name, weight, goal selected) | ✅ | ⏳ |
| 13 | **Update** – save | Alex → "Alexander", 80 kg, Weight Gain → Update | Redirects to dashboard, shows Alexander, **2400 kcal** | ✅ | ⏳ |
| 14 | **Delete** – page | Click Delete | Confirmation page shows the profile name | ✅ | ⏳ |
| 15 | **Delete** – confirm | Yes, Delete | Redirects to dashboard, profile gone, "1 total" | ✅ | ⏳ |
| 16 | Delete – cancel | Cancel | Returns to dashboard, profile still there | ⏳ | ⏳ |
| 17 | Data persists after server restart | Restart server, open dashboard | Profiles still there | n/a | ⏳ |
| 18 | Form validation | Submit calculator/edit with empty fields | Browser blocks submission | ✅ | n/a |

## 3. Robustness

| # | Test | Expected | Result |
|---|------|----------|--------|
| 19 | Invalid id, e.g. `/edit/999` and `/delete/xyz` | Error page shown, server keeps running | ✅ (**was a bug**: the server crashed; fixed by adding `express-async-errors`, see notes) |

## 4. Authentication (when finished)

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

## 5. Deployed (Render) checklist

| # | Test | Result |
|---|------|--------|
| D1 | Render URL opens (allow ~60 s on first load) | ⏳ |
| D2 | Logo, CSS and icons load (no broken images) | ⏳ |
| D3 | Home, Calculator, Dashboard pages open | ⏳ |
| D4 | Create works on the live site | ⏳ |
| D5 | Read / dashboard works on the live site | ⏳ |
| D6 | Update works on the live site | ⏳ |
| D7 | Delete works on the live site | ⏳ |
| D8 | Data is still there after the service restarts/wakes up | ⏳ |
| D9 | Login / logout work on the live site | ⏳ |

## 6. Problems found and fixed during testing

1. **Unresolved merge conflicts** (`<<<<<<< HEAD` markers) were left in `app.js`, `routes/index.js`, `routes/users.js`, `package.json`, `package-lock.json`, `style.css` and three views, so the app could not start. Resolved by keeping the database version of the code and re-applying the UI.
2. **File name case mismatch:** `routes/index.js` required `../models/Profile` but the file is `models/profile.js`. This works on Windows/macOS but crashes on Linux (Render). Fixed the require to `../models/profile`.
3. **Server crash on invalid id:** opening `/edit/999` crashed the whole server (Mongoose throws inside an async route, and Express 4 does not catch it). Fixed by adding `express-async-errors` (one `require` line at the top of `app.js`), so the error page is shown instead.
4. **Broken logo path** on the home page (`/images/...` but the file was in `stylesheets`). Moved to `public/images`.
5. **Node version:** Mongoose 9 needs Node 20.19+, so `package.json` now sets `engines.node`.
6. The calorie-estimate logic (weight × 30) is unchanged.
