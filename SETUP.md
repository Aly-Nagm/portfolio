# Aly Ahmad Mohamed Nagm — Portfolio

A responsive HTML/CSS/JavaScript portfolio with:
- Public read-only portfolio and project showcase.
- Interactive concept simulations for Smart City, Spider Robot, SENTINEL, OptiMind, and NileGuard.
- Private Supabase-authenticated admin dashboard.
- Add/edit/delete projects, publish/unpublish, GitHub/demo links, image and certificate uploads.
- Supabase Row Level Security (RLS) policies restricting management to the configured admin email.

## 1. Run the website locally

1. Extract the ZIP.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension (or use any static web server).
4. Right-click `index.html` → **Open with Live Server**.
5. Open `admin.html` for the dashboard.

The public portfolio includes sample project content and simulations before Supabase is connected. The admin dashboard requires Supabase configuration.

## 2. Connect Supabase

1. Create a project at https://supabase.com/.
2. In Supabase, open **Project Settings → API** and copy the **Project URL** and **anon/public key**.
3. Open `js/config.js` and replace:
   - `YOUR_SUPABASE_PROJECT_URL`
   - `YOUR_SUPABASE_ANON_KEY`
4. Keep `ADMIN_EMAIL` as `ali.mohamed.25030182@iu.edu.eg`, or update it consistently in both `js/config.js` and `supabase-setup.sql`.
5. Open **SQL Editor** in Supabase, paste all of `supabase-setup.sql`, and run it.
6. Open **Authentication → Users → Add user**. Create the admin user using `ali.mohamed.25030182@iu.edu.eg` and a strong password. Confirm the user if the dashboard requires email confirmation.
7. Open `admin.html`, sign in with that account, and start managing projects.

**Security:** The browser uses only the Supabase anon/public key. Never paste a Supabase `service_role` key into `config.js` or any frontend file. Database and Storage Row Level Security policies enforce admin-only changes. Do not share your admin password.

## 3. Add project content

From Admin Dashboard:
- Enter project title, category and description.
- Add GitHub repository and optional live demo links.
- Upload a project image and certificate (optional).
- Select the matching simulation.
- Check “Publish on public portfolio” and save.

A project can be saved as a draft by unchecking Publish.

## 4. Current project descriptions

The portfolio starts with five sample projects based on the details supplied:
1. Smart City & Smart Garage
2. Spider Robot — Embedded Systems Club
3. SENTINEL — Wireshark and encrypted password vault concept
4. OptiMind — university timetable scheduling
5. NileGuard Climate & Reanalysis Dataset

The simulation widgets are illustrative front-end demonstrations, not live hardware, real network scanning, validated crop predictions, or a production timetable optimizer.

## 5. Final polish before sharing with recruiters

- Replace sample artwork with real project photos.
- Upload the actual certificates.
- Add the exact GitHub URLs for each repository.
- Add a final PDF CV at `assets/Aly_Ahmad_Nagm_CV.pdf`.
- Review all project descriptions and confirm award year.
- Deploy the folder using GitHub Pages, Netlify, or Vercel. For a live admin dashboard, configure Supabase Authentication redirect URLs for your deployed domain.

## 6. Contact details currently shown

- Name: Aly Ahmad Mohamed Nagm
- Phone: +20 127 323 5572
- University email: ali.mohamed.25030182@iu.edu.eg
- Gmail: alynagm60@gmail.com
- Location: Cairo, Egypt
