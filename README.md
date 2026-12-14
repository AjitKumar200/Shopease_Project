# ShopEase — React E-commerce Frontend

A responsive e-commerce storefront built with React, Vite, JavaScript and CSS.

## Features
- Product grid with product imagery, ratings and pricing
- Search by product name or category
- Category filters
- Sort by featured, price and rating
- Add to cart, remove items and update quantities
- Cart subtotal and item count
- Cart persistence with `localStorage`
- Wishlist toggle (frontend interaction)
- Responsive layouts for desktop, tablet and mobile
- Newsletter form validation (demo only)

## Requirements
- Node.js 18 or newer
- npm

## Run in VS Code
1. Extract the `ShopEase` folder.
2. Open the folder in VS Code (`File → Open Folder`).
3. Open the integrated terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
ShopEase/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    └── data/
        └── products.js
```

## Notes
- This is a frontend demonstration project. Checkout is intentionally not connected to a payment gateway or backend.
- Product catalogue data is stored locally in `src/data/products.js`.
- Product photos are loaded from Unsplash, so an internet connection is needed to display them.
- Cart contents are saved in browser local storage.
- Replace product data and images with your own assets before publishing a production store.
