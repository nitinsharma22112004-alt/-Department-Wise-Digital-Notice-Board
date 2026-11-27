# 🎓 CampusNotice &mdash; Department-Wise Digital Notice Board

A modern, production-grade, frontend-only college portal engineered to digitize college announcements, examination schedules, event invitations, academic circulars, and campus recruitment drives.

---

## 🚀 How to Deploy on Render (Free & 1-Click)

This project is pre-configured for instant zero-configuration deployment on **[Render.com](https://render.com)** as a **Static Site**.

### Method 1: Using Render Dashboard (Recommended)

1. Log in to **[Render.com](https://dashboard.render.com/)**.
2. Click **"New +"** in the top navigation bar and select **"Static Site"**.
3. Connect your GitHub account and select your repository:  
   👉 `nitinsharma22112004-alt/-Department-Wise-Digital-Notice-Board`
4. Fill in the following settings:
   - **Name:** `campus-digital-notice-board` (or any name you prefer)
   - **Branch:** `main`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
5. *(Important for React Router)*: Render will automatically detect the included `public/_redirects` and `render.yaml` rule (`/* -> /index.html 200`), ensuring page refreshes and direct links like `/student/dashboard` never return 404 errors.
6. Click **"Create Static Site"**.
7. Render will build and deploy your site in ~1 minute and provide you with a live `https://<your-app>.onrender.com` URL!

---

### Method 2: Using Render Blueprint

1. In your Render Dashboard, click **"New +"** &rarr; **"Blueprint"**.
2. Select your repository: `nitinsharma22112004-alt/-Department-Wise-Digital-Notice-Board`.
3. Render will automatically read the included `render.yaml` file and configure everything automatically.
4. Click **"Apply"**.

---

## 🔑 Simulated Login Credentials

Quickly test both roles using simulated authentication:

| Role | Email | Password | Destination Dashboard |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@campusnotice.com` | `admin123` | `/admin/dashboard` |
| **Student** | `student@campusnotice.com` | `student123` | `/student/dashboard` |

*(Tip: On the `/login` page, click either demo pill button to automatically populate credentials.)*

---

## 🧭 Page Routes & Core Features

### 🌐 Public Portal
- **`/` (Home)**: Hero section with live announcement ticker, college statistics counter, features breakdown, recent notices grid, department showcase, and accreditation footer.
- **`/notices` (All Notices)**: Full announcement explorer with real-time keyword search, department dropdown, category filters, academic year selector, sort order, and load more pagination.
- **`/notices/:id` (Notice Details)**: Detailed document view with verified issuing authority, target semester, rich announcement text, simulated PDF download button, print circular, and copy share link.
- **`/about` (About College)**: Institutional background, core mission, and accreditation pillars.
- **`/contact` (Helpdesk)**: Campus directory, administrative office hours, and simulated inquiry ticket form.
- **`/login` (Portal Login)**: Role selection (Student vs. Admin), password visibility toggle, remember-me checkbox, and role-based redirects.

### 👨‍🎓 Student Dashboard (`/student/*`)
- **`/student/dashboard`**: Personalized welcome banner, stats cards, in-dashboard search & filters, and notice cards.
- **`/student/notices`**: Stream-filtered circulars by category (Examination, Events, Holidays, Academic, Placement).
- **`/student/profile`**: Editable student credentials persisted to `localStorage`.

### 🛡️ Admin Management Console (`/admin/*`)
- **`/admin/dashboard`**: Live metrics, recent circulars data table with status badges (`Published` vs. `Draft`), audit activity timeline, and quick-action shortcuts.
- **`/admin/manage-notices`**: Management table with inline **Edit Modal** and **Delete Confirmation Modal**.
- **`/admin/create-notice`**: Compose circulars with Title, Category, Department, Year, Priority, Dates, Summary, Full Body, and **Simulated PDF Upload Dropzone**. Actions: "Publish Notice", "Save as Draft", and "Live Preview Modal".
- **`/admin/departments`**: Add, Edit, and Delete department divisions (CSE, IT, ECE, MECH, CIVIL, AIML).
- **`/admin/categories`**: Custom category color picker, description, and notice counter.
- **`/admin/profile`**: Staff profile credentials with local persistence.

---

## 💻 Local Development

```bash
# Start development server
npm run dev

# Or build for production
npm run build
```
