# Star Wars Character App (Picsum images, JS)

This project implements the Star Wars Character App using JavaScript, Vite, React, and Tailwind CSS.
It uses **Picsum** images (random per character id) so no external image downloads are required.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Run the dev server:
```bash
npm run dev
```

3. Run tests:
```bash
npm run test
```

## Login (mocked)
- Username: `demo`
- Password: `password`

Notes:
- Cards use deterministic Picsum images: `https://picsum.photos/seed/sw-<id>/400/300`
- The app fetches species & homeworld details on-demand for the modal.
