# Portfolio development

The profile README and [one-page CV](resume.pdf) live alongside a Next.js, React and TypeScript portfolio.

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run `npm run build` to check the production build and `npm start` to serve it.

## Content and print views

[Portfolio data](src/lib/data.ts) supplies the work history, skills and project summaries. [ResumeView](src/components/ResumeView.tsx) renders the printable views.

| View | Local route |
| --- | --- |
| Full CV | `/resume` |
| Business development | `/resume?focus=bd` |
| Business systems | `/resume?focus=systems` |

The PDF linked from GitHub is a separate file. When dates or roles change, review the profile README, the PDF and the portfolio data together.
