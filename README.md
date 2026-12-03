# Harish Dange – Portfolio

React + Vite + Tailwind CSS + Framer Motion + Lucide React.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview
```

## 3 things to do before publishing

1. **Profile photo** – copy your photo to `public/profile.jpg` (until then, an "HD" badge is shown).
2. **Resume** – a resume PDF built only from the details you gave is already at
   `public/Harish_Dange_Resume.pdf`. Replace it with your own PDF (keep the same file name).
3. **Email** – edit `email` in `src/data/content.js`.

Optional:
- Project GitHub links: set `github` for VoteX / SecureXon in `src/data/content.js`
  (the button only appears when a link is set).
- Contact form: copy `.env.example` to `.env` and add a Formspree form ID to send mail
  directly. Without it, the form opens the visitor's email app with the message filled in.

## Structure

```
src/
  components/   Navbar, Hero, About, CyberSkills, TechSkills, Projects,
                Experience, Education, Contact, Footer, Section, NetworkBackground
  data/content.js   all text and links in one place
  hooks/            useTypewriter, useActiveSection
public/             favicon, profile.jpg, resume PDF
```

## Deploy

Works on Vercel / Netlify: build command `npm run build`, output directory `dist`.
