# LearnQuest: Self-Study Platform

**CAT304 — Group Innovation Project and Study for Sustainability (Group 10)**  
**School of Computer Sciences, Universiti Sains Malaysia (USM)**  
**SDG Alignment:** Sustainable Development Goal 4 (Quality Education)

LearnQuest is an integrated, gamified, web-based self-study platform built specifically for Universiti Sains Malaysia (USM) students, lecturers, and administrators. Instead of relying on scattered portals for lecture notes, practice quizzes, peer discussions, and lecturer consultations, LearnQuest brings resource sharing, AI-assisted revision, rule-based weak-topic detection, voxel-avatar gamification, and two-way consultation scheduling together into one workspace.

---

## Live Demo & Test Accounts

* **Live Deployment:** `https://mins198.github.io/LearnQuest/`

| Role | Email | Password | Notes |
| :--- | :--- | :--- | :--- |
| **Administrator** | `admin@usm.my` | `admin123` | Full access to lecturer approvals, USM subject catalogue, Announcements, and content moderation |
| **Lecturer** | `sukumar@usm.my` | `Sukumar123` | Upload official notes, build manual/AI quizzes, and manage consultation requests |
| **Student** | *Register on Login Screen* | *Min. 6 chars* | Instant activation upon registration (`Student` role) |

> **Note:** Newly registered `Lecturer` accounts enter a `PENDING` verification state and must be approved by an Administrator before sign-in is enabled.

---

## Core Modules & Features

### Module 0: Shared Platform & User Management
* **Role-Based Workspaces:** Tailored dashboards and navigation permissions for **Students**, **Lecturers**, and **Administrators** (with Light and Dark Mode support).
* **Official USM Subject Enrolment:** Filter courses by School and Semester (`CPC351`, `CPC353`, `CPC354`, `CPT316`, `CAT304`, plus admin-added subjects) to unlock subject-specific repositories, quizzes, and forums.
* **Live Messaging & Notifications:** Slide-out course group chat and private messaging drawer alongside a real-time notification bell for announcements, new quizzes, and consultation updates.

### Module 1: Academic Resource & Assessment Management
* **Centralised Study Repository:** Lecturers upload lecture notes, tutorials, and past-year papers; students search, filter, preview, download, and share study notes.
* **AI Final Exam Study Guides:** Client-side two-column-aware document parsing (`PDF.js`, `Mammoth.js`, `JSZip`) paired with AI generation to produce structured conceptual summaries, side-by-side comparison matrices, practice exam Q&As, and active-recall flashcards.
* **Manual & AI Exam Quiz Engine:** Lecturers create quizzes manually or generate verified `MCQ`, `True/False`, and `Short Answer` questions directly from uploaded course files with configurable durations, due dates, and attempt limits.
* **Content Administration:** Users can flag inappropriate files or posts; administrators review reports, delete violating content, and issue automated user warnings.

### Module 2: Intelligent Learning & Progress Management
* **Rule-Based Weak Topic Identification:** Automatically aggregates quiz attempts by subject and topic, flagging any topic with an average score below `60%` as **Needs Review**.
* **Personalised Revision Recommendations:** Generates one-click revision shortcuts on the **My Grades** and **Profile** views that route students directly to the matching subject material repository.
* **Learning Progress Tracking:** Displays overall averages, total quiz attempts, subject mastery classifications (`Mastered`, `Needs Review`, `Not Attempted`), and study calendar deadlines.

### Module 3: Collaborative Learning & Gamification
* **Subject Q&A Discussion Forum:** Enrolled students and lecturers post questions with file attachments, reply to peers, and like helpful solutions.
* **Quests, Coins (RM), XP & Achievements:** Completing main quests (course quizzes) and side quests awards experience points (`XP`) for levelling up and virtual currency (`RM`), alongside 6 unlockable milestone achievements.
* **Customisable 32x64 Voxel Avatar & Shop:** Interactive pixel/voxel character builder supporting Male and Female characters, skin tones, hairstyles, optional Hijab styles/colours, profile photo uploads, and purchasable `Clothes`, `Pants`, and `Accessories`.
* **Dual Leaderboards:** Ranks students dynamically by **Top Scorers** (Level & XP progression) and **Top Likes** (Trusted Peer Solvers).

### Module 4: Academic Consultation & Appointment Management
* **Smart Consultation Booking:** Students select an enrolled subject, approved lecturer, preferred date, time slot, and consultation purpose via an interactive calendar.
* **Automated Conflict Validation:** Prevents overlapping or double-booked sessions against confirmed (`APPROVED`) lecturer appointments at both request submission and approval stages.
* **Two-Way Counter-Offer System:** If a requested slot is unavailable, lecturers can propose multiple alternative free dates and time slots with a custom note for the student to confirm in one click.
* **Reminders & History Log:** Generates automatic consultation reminders for today's and tomorrow's confirmed sessions and archives completed or declined appointments in a clean history log.

---

## Technology Stack

* **Frontend & UI:** HTML5, CSS3, Tailwind CSS, Font Awesome 6, Google Fonts (`Orbitron` & `Plus Jakarta Sans`), Custom `32x64` Voxel SVG Renderer
* **Application Logic:** Vanilla JavaScript (ES6+)
* **Cloud Backend & Real-Time Sync:** Firebase Authentication & Firebase Cloud Firestore (`onSnapshot` real-time state synchronisation + chunked file storage up to 8 MB)
* **Local Persistence Fallback:** Browser `IndexedDB` (`LearnQuest_LocalStore_v12`) & `LocalStorage`
* **Document Parsing & AI Integration:** `PDF.js`, `Mammoth.js` (`.docx`), `JSZip` (`.pptx`), and Cloudflare Workers proxying requests to the Google Gemini API

---

## Project Structure

```text
LearnQuest/
├── index.html      # Main single-page application layout, auth screens, sidebar & modals
├── styles.css      # Custom gradients, responsive drawer transitions, voxel animations & dark mode
├── app.js          # Core state engine, Firestore/IndexedDB sync, AI parser & all 4 modules
└── README.md       # Project documentation
```

---

## Getting Started (Run Locally)

Because LearnQuest is a client-centric web application with zero build-step dependencies, you can run it locally in seconds:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mins198/LearnQuest.git
   cd LearnQuest
   ```

2. **Start a local static server** (recommended so browser module/PDF workers load cleanly):
   * **Option A — VS Code Live Server:** Right-click `index.html` and select **Open with Live Server**.
   * **Option B — Python HTTP Server:**
     ```bash
     python -m http.server 8000
     ```
     Then open `http://localhost:8000` in Chrome, Edge, Firefox, or Safari.

---

## Team Members & Contributions (Group 10)

**Supervisor:** Dr. Sukumar Lecthmunan

| Name | Matric Number | Assigned Module | Email |
| :--- | :--- | :--- | :--- |
| **Ahmad Syahmi Bin Jaafar** | 23302012 | Module 1: Academic Resource and Assessment Management | `adsyahmi198@student.usm.my` |
| **Izzat Hilmi Bin Ramli** | 23303618 | Module 2: Intelligent Learning and Progress Management | `izzathilmi@student.usm.my` |
| **Muhammad Fikri Bin Iskandar** | 23303918 | Module 3: Collaborative Learning and Gamification | `muhammadfikri@student.usm.my` |
| **Muhamad Arif Bin Mohd Zaini** | 23302784 | Module 4: Academic Consultation and Appointment Management | `arifzaini@student.usm.my` |

---

## License

Developed for academic coursework under **CAT304: Group Innovation Project and Study for Sustainability**, School of Computer Sciences, Universiti Sains Malaysia.
