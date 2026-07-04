# Python Mastery Hub

A free, responsive Python learning platform that runs entirely as a static React application on GitHub Pages. It includes 24 guided lessons, quizzes, hands-on tasks, projects, in-browser Python practice, Firebase Authentication, and Firestore progress sync.

## What is included

- Beginner-to-expert curriculum stored locally in `src/data/course.js`
- Email/password accounts, Google sign-in, password reset, and logout
- Firestore progress sync with a browser-storage fallback for guests
- Resume learning, progress dashboard, lesson completion, and mini quizzes
- Eight progressive project briefs
- CodeMirror editor and optional real in-browser Python execution with Pyodide
- Responsive Google AdSense placements with configuration-safe development previews
- Responsive light/dark interface
- Hash-based routing that works on project and custom-domain GitHub Pages sites
- GitHub Actions deployment workflow and locked-down Firestore rules

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

The site works without Firebase configuration, but sign-in stays disabled and guest progress is kept only in the current browser.

Useful commands:

```bash
npm run dev      # development server
npm run lint     # source checks
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Firebase setup (free Spark plan)

1. Create a project in the [Firebase console](https://console.firebase.google.com/). Analytics is optional.
2. Open **Project settings → Your apps**, add a **Web app**, and copy its configuration values.
3. Copy `.env.example` to `.env.local` and replace every placeholder. Do not commit `.env.local`.
4. Open **Build → Authentication → Get started**.
5. In **Sign-in method**, enable **Email/Password** and **Google**. Select a support email for Google.
6. Open **Build → Firestore Database → Create database**. Choose a nearby region and start in production mode.
7. Install the Firebase CLI, authenticate, and deploy the included rules:

```bash
npm install -g firebase-tools
firebase login
cp .firebaserc.example .firebaserc
# Replace the project id inside .firebaserc
firebase deploy --only firestore:rules
```

The included rules allow a signed-in user to read and update only `users/{their-uid}`. Never use permissive test-mode rules in production.

### Firebase web keys

Firebase's browser configuration identifies the Firebase project; it is not an admin credential. Security comes from Authentication, Firestore rules, authorized domains, and API-key restrictions. Still keep configuration in environment files so each deployment can choose its own project. Never place service-account JSON or private server keys in this repository.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Secrets and variables → Actions**.
3. Add these repository secrets using the values from your local `.env.local`:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
4. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
5. Push to `main`, or manually run **Deploy to GitHub Pages** under the Actions tab.

The workflow installs from `pnpm-lock.yaml`, builds the app, and deploys `dist/`. Vite uses a relative base URL and the app uses `HashRouter`, so both `username.github.io/repository/` and custom domains work without route rewrite rules. Local `npm install` and all documented npm commands remain fully supported.

After the first deployment, add `username.github.io` to **Firebase Console → Authentication → Settings → Authorized domains**. If the site is a project page, authorization still uses the host only—do not include `/repository`.

## Connect a custom domain

1. In **GitHub repository → Settings → Pages → Custom domain**, enter the domain and save it. GitHub creates or updates the `CNAME` setting for the deployment.
2. At your DNS provider, configure one of the following:
   - For `www.example.com`, add a `CNAME` record pointing `www` to `username.github.io`.
   - For an apex domain such as `example.com`, add the GitHub Pages `A` and `AAAA` records shown in [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. Wait for DNS verification, then enable **Enforce HTTPS** in GitHub Pages settings.
4. Add the custom host (for example, `learn.example.com`) to Firebase Authentication's **Authorized domains**.
5. In Google Cloud Console, restrict the Firebase API key to your GitHub Pages and custom-domain HTTP referrers, while retaining the Firebase APIs the app needs.

Do not add a placeholder `public/CNAME` file before knowing the real domain; an incorrect committed value can override the Pages setting on deployment.

## Google AdSense banner setup

The app has responsive banner placements on the home page, curriculum, and lesson pages. In development they appear as labelled previews. In production they remain absent until valid AdSense values are supplied, so incomplete configuration never loads Google's advertising script or leaves empty ad boxes.

### 1. Get the site approved

1. Publish the site with useful content and a working custom domain or GitHub Pages address.
2. Create an account at [Google AdSense](https://www.google.com/adsense/) and add the exact production site under **Sites**.
3. Copy your publisher ID, which has the form `ca-pub-1234567890123456`.
4. Set `VITE_ADSENSE_CLIENT_ID` for the production build. Vite then injects Google's `google-adsense-account` verification meta tag into the document head.
5. Deploy, use AdSense's **Verify** action, and request review. Google states that approval can take several days and sometimes 2–4 weeks. See [Connect your site to AdSense](https://support.google.com/adsense/answer/7584263).

Keep `VITE_ADSENSE_ENABLED=false` until you are ready to request ads. Never use a made-up publisher ID on the public site.

### 2. Create responsive banner units

In AdSense, open **Ads → By ad unit → Display ads**. Create three descriptively named display units and leave **Responsive** selected:

- `Python Mastery – Home banner`
- `Python Mastery – Curriculum banner`
- `Python Mastery – Lesson banner`

Copy each numeric `data-ad-slot` value into `.env.local`:

```env
VITE_ADSENSE_ENABLED=true
VITE_ADSENSE_CLIENT_ID=ca-pub-1234567890123456
VITE_ADSENSE_HOME_SLOT=1111111111
VITE_ADSENSE_COURSE_SLOT=2222222222
VITE_ADSENSE_LESSON_SLOT=3333333333
```

Responsive display units automatically adapt to desktop, tablet, and mobile widths. The implementation gives every ad a full-width parent with no maximum height, matching Google's responsive-unit guidance. See [Create a display ad unit](https://support.google.com/adsense/answer/9274025) and [responsive display behaviour](https://support.google.com/adsense/answer/9183362).

### 3. Configure GitHub Pages

Open **GitHub repository → Settings → Secrets and variables → Actions → Variables** and add:

- `VITE_ADSENSE_ENABLED` with value `true`
- `VITE_ADSENSE_CLIENT_ID`
- `VITE_ADSENSE_HOME_SLOT`
- `VITE_ADSENSE_COURSE_SLOT`
- `VITE_ADSENSE_LESSON_SLOT`

These identifiers are public in rendered ad code, so repository variables are appropriate; they are not private credentials. Run the Pages workflow again after saving them.

### 4. Privacy, consent, and safe testing

- In AdSense, configure **Privacy & messaging** before enabling ads. Google requires a certified consent-management platform for personalized ads served in the EEA, UK, and Switzerland; Google's own European regulations message is one available certified option. Review [Google's CMP requirements](https://support.google.com/adsense/answer/13554116).
- Add accessible Privacy, Cookie, Terms, and Contact pages appropriate to your jurisdiction before launch. This repository does not provide legal advice or a universal consent banner.
- Do not click your own live ads or ask anyone else to click them. Use the built-in development placeholders while styling placements.
- Keep ads clearly separated from navigation, quiz answers, and lesson controls. The current placements are intentionally outside interactive controls.
- Ad blockers and unfilled inventory can make approved units appear blank. Confirm the environment variables and AdSense site status before diagnosing the component.

The reusable integration lives in `src/components/AdBanner.jsx`. To add another placement, create a responsive display unit, add its slot as a `VITE_` environment variable, and render `<AdBanner slot={...} placement="Name" />` away from interactive controls.

## Edit or add lessons

Course content is local and admin-free. Each object in `src/data/course.js` contains:

```js
{
  id, module, level, title, minutes, summary,
  concepts: [],
  explanation: [],
  code: '',
  task: '',
  quiz: { question, options: [], answer, explanation }
}
```

Use a unique URL-safe `id`; keep `answer` as the zero-based index of the correct option. Lesson order in the array controls the learning path. Project briefs live in `src/data/projects.js`.

## Architecture

```text
src/
├── components/       reusable navigation and learning UI
├── context/          authentication, progress, and theme state
├── data/             local curriculum and project content
├── lib/              Firebase, errors, and lazy Pyodide loader
├── pages/            routed screens
├── styles/           Tailwind entry and shared component styles
├── App.jsx            route map
└── main.jsx           application providers and bootstrap
```

Progress is stored in `users/{uid}` as `completed`, `lastLessonId`, profile display fields, and a server timestamp. When a guest later signs in for the first time, their local progress initializes the new Firestore document. Existing cloud progress takes precedence on future sign-ins.

## Cost and operational notes

GitHub Pages hosting is free for eligible repositories. Firebase's Spark plan and Firestore include no-cost quotas suitable for a learning project, but quotas are finite—monitor usage in Firebase Console. Pyodide is fetched from jsDelivr only after the learner presses **Run**; the rest of the site remains a static bundle. The app never executes Python on your infrastructure.

## Pre-launch checklist

- Run `npm run lint && npm run build`.
- Deploy Firestore rules and verify one account cannot access another user's document.
- Test email verification/reset delivery and Google popup behavior on the production host.
- Add every production host to Firebase Authorized domains.
- Set API-key referrer restrictions in Google Cloud Console.
- Verify desktop/mobile layouts, dark mode, quiz completion, refresh persistence, and resume behavior.
- Review Firebase and GitHub usage periodically to remain inside free-tier limits.
