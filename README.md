# Shweta Dhurve — Data Analyst Portfolio

A responsive React portfolio with a motion-aware Three.js data-space background, project case studies, resume download, and a contact form that can use Formspree or fall back to email.

## Run locally

1. Install [Node.js](https://nodejs.org/) (Node 20.19+ or 22.12+).
2. In this folder, run:

   ```sh
   npm install
   npm run dev
   ```

3. Open the local URL printed by Vite.

Create a production build with `npm run build`. Preview it locally with `npm run preview`.

## Update portfolio content

- Edit the text, skills, project details, contact links, and Formspree setting in [`src/data.js`](./src/data.js).
- Replace `public/resume.pdf` with the latest resume PDF, keeping the same filename.
- Replace `public/shweta-avatar.png` with your preferred profile image, keeping the same filename.
- Project metrics, the Street Food Network repository URL, and the Service Desk capstone repository URL are intentionally marked for completion in `src/data.js`.
- To enable direct form submission, create a free form at [Formspree](https://formspree.io/), then set `formspreeEndpoint` in `src/data.js` to its endpoint. Until then, the form opens the visitor’s default email app with the message filled in.

## Free deployment with Netlify

1. Push this project to a GitHub repository.
2. Sign in to [Netlify](https://www.netlify.com/) and choose **Add new site → Import an existing project**.
3. Connect the GitHub repository.
4. Set the build command to `npm run build` and the publish directory to `dist`.
5. Choose **Deploy site**. Netlify will provide a public URL and redeploy on future pushes.

Alternatively, run `npm run build` locally and drag the generated `dist` folder into Netlify’s manual deploy area.

## Before sharing publicly

- Add verified key-result metrics and the missing Street Food Network and Service Desk GitHub URLs.
- Add your LinkedIn profile URL in `src/data.js`.
- Add a Formspree endpoint if you want messages delivered without opening the visitor’s email app.
- Confirm whether the IT Service Desk capstone and FireBlaze AI CFO participation are separate projects; both are listed in the supplied details.
- Confirm the content and outcomes for repository-only projects currently marked for detail.
