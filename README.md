# Abhinav P Ajith — Personal Engineering Portfolio (Node.js / Next.js)

Built with **Node.js**, **Next.js 14 (Static Export)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, and pre-configured for automated **GitHub Pages** deployment.

## Pre-Configured Profile Details
- **Name:** Abhinav P Ajith
- **Education:** B.Tech in Electronics and Communication Engineering, Amrita Vishwa Vidyapeetham, Bengaluru (CGPA: 8.06/10)
- **GitHub:** https://github.com/abhinavpajith
- **LinkedIn:** https://www.linkedin.com/in/abhinav-p-ajith-945042289
- **Email:** abhinavachus@gmail.com

> **Resume Setup:** Drop your PDF resume into `public/resume.pdf`. Until `public/resume.pdf` is added, clicking **Download Resume** automatically generates and downloads a clean text summary of your profile so there are no broken links.

---

## Local Development (Node.js 18+ / 20+)

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to inspect the portfolio locally.

To test the production static build locally:

```bash
npm run build
```

This generates the static site inside `./out`.

---

## Deploying to GitHub Pages

This project includes `.github/workflows/deploy.yml`, which automatically detects whether your repository is a user root site (`abhinavpajith.github.io`) or a project subpath (`abhinavpajith.github.io/<repo-name>`) and configures `NEXT_PUBLIC_BASE_PATH` during CI build.

1. Create a public GitHub repository (for example, `abhinavpajith.github.io` or `portfolio`).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Next.js engineering portfolio"
   git branch -M main
   git remote add origin https://github.com/abhinavpajith/<your-repo-name>.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Your site will build and go live automatically.
