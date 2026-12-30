# Manish Kumar · Software Engineer

[Live portfolio](https://portfolio-manish-kumar-tau.vercel.app/) · [Netlify](https://manish-kumar-portfolio-website.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/manish-kumar-7b0535229/) · [GitHub](https://github.com/manishpxl)

I build full-stack applications with React, Node.js and MongoDB. This portfolio brings together my projects, freelance websites, experience, technical skills and certifications.

## Featured work

| Project | What it does |
| --- | --- |
| [PrepNexa AI](https://prepnexa-ai-client.onrender.com/) | Generates interview questions from a résumé and gives feedback on spoken answers. |
| [TechRozgaar](https://github.com/manishpxl/Job-Portal-Mern-TechRozgaar) | Connects job discovery, applications and recruiter screening in a MERN application. |
| [Pandal Hoppers](https://pandalhoppers.in/) | Helps visitors plan Durga Puja routes and compare crowd reports. |
| [Green Garden](https://green-garden-mern.vercel.app/) | A plant store with product filters and a shopping cart. |
| [Inventory Management](https://github.com/manishpxl/Inventory-System) | A JavaFX and MySQL desktop application with role-based access. |
| [E-Learning Tech Sphere](https://e-learning-tech-sphere.netlify.app/) | A responsive learning interface built with Bootstrap and JavaScript. |

## Run locally

Use Node.js 22 or newer. The portfolio uses HTML, CSS, JavaScript and built-in Node modules.

```sh
git clone https://github.com/manishpxl/Portfolio-Manish-Kumar.git
cd Portfolio-Manish-Kumar
node server.js
```

Open [localhost:3311](http://localhost:3311). No package installation is needed.

## Publish

- **Vercel** — The [Vercel configuration](vercel.json) runs `node build.js` and publishes `dist/`. After a production deployment, open the [live résumé](https://portfolio-manish-kumar-tau.vercel.app/manishkumar_resume.pdf) and check that it matches `manishkumar_resume.pdf` in the repository.
- **Netlify** — Connect this repository, select `main` as the production branch and leave the base directory at the repository root. The included `netlify.toml` runs `node build.js` and publishes `dist/`. For manual deployment, run that command locally and upload the generated folder.
- **GitHub Pages** — Serve the root of `main`. The site uses relative asset paths and hash navigation.

## Contact and chat

FormSubmit forwards contact messages to manish19464@gmail.com. When publishing on a new domain, submit a test and check the recipient inbox for an activation request. Confirm delivery after activation.

The chat searches the portfolio locally and can use a compatible browser’s on-device language model. The optional Node server supports hosted responses when `OPENAI_API_KEY` is set in the server environment. Keep keys out of Git and browser code. Set usage limits before exposing the API publicly.

## Update content

- Edit `index.html` for the profile, skills, experience and certificates.
- Edit `facts.js` for project links and assistant answers, and `studio.js` for freelance details.
- Update `style.css` for responsive layouts and `pages.js` for navigation and animated roles.
- Replace `manishkumar_resume.pdf` to update the downloadable résumé. Add new static files to `build.js` when needed.

## Credits

[MIT license](LICENSE). Icons include Devicon, Simple Icons, LobeHub and VectorLogoZone. See [icon license](icons/LICENSE.txt). Brand marks belong to their respective owners.
