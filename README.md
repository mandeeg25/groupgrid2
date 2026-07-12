# GroupGrid

The GroupGrid marketing website and product, as a standard React (Vite) app.
The whole app lives in `src/App.jsx`.

## Put this on GitHub (no terminal needed)

1. Go to github.com and click the green **New** button to create a repository.
   Name it `groupgrid`, leave everything else empty, and click **Create repository**.
2. On the new empty repo page, click the link **uploading an existing file**.
3. On your computer, unzip the download, then **open the `groupgrid-app` folder**
   and drag everything **inside** it into the upload box (not the folder itself).
   - Some files start with a dot (`.github`, `.gitignore`, `.prettierrc.json`).
     On a Mac, press **Cmd + Shift + .** in Finder to show hidden files first, so
     they get included. The `.github` folder is what runs the automatic build check.
4. Type a short message like "first upload" and click **Commit changes**.
5. Open the **Actions** tab at the top of your repo. A check runs automatically.
   Green means the app compiles. Red opens the error if something needs fixing.

If dragging the hidden `.github` folder is a hassle, you can skip it in step 3, then
add it by hand: **Add file, Create new file**, type the name
`.github/workflows/ci.yml`, and paste the contents of that file from the zip.

## See it live (optional, still no terminal)

1. Go to vercel.com (or netlify.com) and sign in with GitHub.
2. Click **Add New, Project**, pick your `groupgrid` repo, and click **Deploy**.
3. It installs, builds, and gives you a live URL. Every future change auto-deploys.

## For a developer (or Claude Code) later

- `npm install` then `npm run dev` to run locally.
- `npm run build` to verify it compiles.
- `npm run format` to auto-format with Prettier (this is what safely breaks up the
  long lines and tidies the code).
- The app is one file today (`src/App.jsx`). A good next step is splitting it into
  modules (tokens, icons, engine, templates, pages) once it is in the repo.

## Stack

React 18, Vite 5, lucide-react (icons), xlsx (spreadsheet parsing), Prettier.
