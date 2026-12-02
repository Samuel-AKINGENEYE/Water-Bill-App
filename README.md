# AquaPay Water Bill App

A responsive React and Tailwind CSS frontend for viewing water usage, understanding billing, and starting a payment.

## Live deployment

- Vercel: https://water-bill-app-two.vercel.app/
- GitHub: https://github.com/Samuel-AKINGENEYE/Water-Bill-App

## Local development

```bash
npm install
npm run dev
```

Open the URL shown by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The `dist` directory is the deployable frontend. Vercel is configured through `vercel.json` to use the Vite build and serve the SPA at the root URL.

## Tech stack

- React 18
- Vite 5
- Tailwind CSS 3
- GitHub Actions-ready static deployment

## Full-stack roadmap

The frontend currently uses in-app demo interactions. The planned backend work includes:

1. REST API and PostgreSQL data model
2. Authentication, password reset, and session management
3. Customer and meter management
4. Bill generation and invoice history
5. Secure payment-provider integration and webhooks
6. API tests, CI/CD, observability, and role-based access

## Contributing

Create a branch from `main`, keep commits focused, and open a pull request. Link each change to an issue where possible.