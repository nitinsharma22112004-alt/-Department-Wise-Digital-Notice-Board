# 🎓 CampusNotice &mdash; Department-Wise Digital Notice Board

A modern, production-grade, frontend-only college portal engineered to digitize college announcements, examination schedules, event invitations, academic circulars, and campus recruitment drives.

---

## 🌟 Architecture & Tech Stack

- **Framework**: React.js (Vite)
- **Routing**: `react-router-dom` with role-protected client-side routes
- **Styling**: Modern CSS3 SaaS Dashboard styling with CSS variables, Glassmorphism, and responsive Grid/Flexbox
- **Icons**: `lucide-react`
- **Data & State Persistence**: `localStorage` (Changes made in Admin/Student views persist across sessions)
- **Backend-Ready Separation**: Clean context and service interfaces (`AuthContext`, `NoticeContext`, `ToastContext`, `localStorage.js`) ready to connect to a real Node/Express/MongoDB API without redesigning the UI.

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
- **`/student/dashboard`**:
  - Personalized welcome banner showing student name, department, roll number, and year.
  - Live metric cards (Total Circulars, Urgent Timetables, Branch Notices, Upcoming Events).
  - Search & filter toolbar (Department, Category, Year, Sort).
  - Notice cards with attachment badges and direct detail links.
- **`/student/notices`**: Stream-filtered circulars by category (Examination, Events, Holidays, Academic, Placement).
- **`/student/profile`**: Editable student credentials (Name, Roll Number, Department, Year, Email, Phone) persisted to `localStorage`.

### 🛡️ Admin Management Console (`/admin/*`)
- **`/admin/dashboard`**:
  - Live SaaS overview metrics (Total Circulars, Published & Live, Drafts, Departments).
  - Recent announcements data table with status badges and quick view/edit/delete actions.
  - System activity timeline & health monitor.
  - Quick-action shortcuts.
- **`/admin/manage-notices`**:
  - Searchable, filterable management table (Title, Category, Department, Date, Status, Priority).
  - Edit notice modal form with real-time save.
  - Delete notice with confirmation dialog.
- **`/admin/create-notice`**:
  - Compose notices with Title, Department, Category, Academic Year, Priority level (Urgent/Normal), Publish & Expiry dates, short summary, full body text, and simulated PDF upload dropzone.
  - Actions: **"Publish Notice"**, **"Save as Draft"**, and **"Live Preview Modal"**.
- **`/admin/departments`**:
  - Manage college faculties (CSE, IT, ECE, MECH, CIVIL, AIML).
  - Add Department modal, Edit Department, and Delete Department.
- **`/admin/categories`**:
  - Manage notice taxonomies (Examination, Events, Holidays, Academic, Placement, General).
  - Custom category color picker, description, and notice counter.
- **`/admin/profile`**:
  - Administrator staff profile management with instant local persistence.

---

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Or build for production
npm run build
```

Open your browser at: **`http://localhost:5173`**
