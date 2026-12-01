# STYLEORA — Day 3 (Cumulative Day 1 + Day 2 + Day 3 project)

## What Day 3 adds
- Separate `admin-panel` static website.
- Demo-only admin sign-in gate.
- Product Create, Read, Update and Delete (CRUD) using JSON Server REST endpoints.
- Order dashboard and order-status updates (`PATCH`).
- CommonJS demonstration using `require()` and `module.exports` in Node.js.
- Render deployment configuration for the API; Netlify deployment instructions for customer and admin sites.

## Project structure
```text
STYLEORA_Day_03/
├── api/                  # JSON Server API + CommonJS demo
├── customer-website/     # Customer-facing store (Day 1 + Day 2)
├── admin-panel/          # Admin dashboard, product CRUD, order management
└── DAY_3_TEACHING_GUIDE.md
```

## Prerequisites
- Node.js and npm
- VS Code and Live Server extension
- Git and a GitHub account
- Render and Netlify accounts

## Run locally on Ubuntu
Open three terminals from the project root.

### Terminal 1 — API
```bash
cd api
npm install
npm run api
```
API: `http://localhost:3000`

### Terminal 2 — Customer website
Open `customer-website/index.html` using VS Code Live Server. Do not use `file://`.

### Terminal 3 — Admin panel
Open `admin-panel/index.html` using VS Code Live Server.

### Demo admin credentials
- Email: `admin@styleora.demo`
- Password: `Styleora@123`

These credentials are deliberately included for teaching. They are not secure: the login check runs in browser JavaScript and can be inspected or bypassed. Never use this pattern for a real admin system.

## Test the admin features
1. Sign in to the admin panel.
2. Open Products and add a test product.
3. Edit its price or stock.
4. Delete the test product.
5. Place a demo order from the customer website.
6. Refresh the admin Orders screen.
7. Change the order status from Placed to Processing, Shipped or Delivered.
8. Refresh `http://localhost:3000/products` and `/orders` to see API data.

## CommonJS demonstration
From the `api` folder:
```bash
npm run commonjs-demo
```
`commonjs-demo.cjs` exports functions with `module.exports`. `commonjs-runner.cjs` imports them with `require()`. The browser files use ES Modules (`import` / `export`).

## Deploy all three parts
First push the complete project to one GitHub repository. From the project root:
```bash
git init
git add .
git commit -m "STYLEORA Day 3 complete project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/styleora-ecommerce.git
git push -u origin main
```
If Git is already configured from Day 2, just run `git add .`, `git commit -m "Add admin panel and Day 3 features"`, and `git push`.

### A. Deploy API on Render
Create a **Web Service** from the GitHub repository. Set:
- Root Directory: `api`
- Runtime: Node
- Build Command: `npm install`
- Start Command: `npm start`

Render gives a URL like `https://your-styleora-api.onrender.com`. Test `/products`, `/categories`, and `/orders`.

### B. Connect both frontends to the live API
Before deploying, update the API base URL in BOTH files:
- `customer-website/js/api.js`: change `http://localhost:3000` to your Render URL.
- `admin-panel/js/config.js`: change `http://localhost:3000` to your Render URL.

Example only: `https://your-styleora-api.onrender.com` (do not add a trailing slash). Commit and push these changes.

### C. Deploy customer website on Netlify
Create a new Netlify site by importing the same GitHub repository:
- Base directory: `customer-website`
- Build command: leave blank
- Publish directory: `.`

### D. Deploy admin panel on Netlify
Create a SECOND Netlify site from the same repository:
- Base directory: `admin-panel`
- Build command: leave blank
- Publish directory: `.`

Now you have three separate URLs: Render API, Netlify customer site and Netlify admin site.

## Important deployment and security notes
- This is a learning/demo project, not production e-commerce software.
- The demo login is client-side only. Anyone can inspect the source and bypass it. Do not publish sensitive admin functions or real customer data with this login.
- JSON Server exposes public write endpoints. Anyone who can reach the API may add/edit/delete products or orders. Do not use it for real commerce.
- Render free web services may spin down after inactivity. The first request can be slow.
- Render free services use ephemeral filesystem storage; changes to `db.json` can be lost after restarts, redeploys or service lifecycle events.
- For a production build, use a real database (e.g. managed PostgreSQL/Supabase), server-side authentication/authorization, validation, rate limiting, and secure payment provider integration. Keep secrets in server environment variables, never in frontend code.
- Payment in the customer site is simulated only.

## Common API endpoints taught
| Action | HTTP method | Endpoint |
|---|---|---|
| List products | GET | `/products` |
| Get one product | GET | `/products/1` |
| Create product | POST | `/products` |
| Update product fields | PATCH | `/products/1` |
| Delete product | DELETE | `/products/1` |
| List orders | GET | `/orders` |
| Update order status | PATCH | `/orders/1` |

## Troubleshooting
- **Failed to fetch:** check that API is running and both frontend config files point to the correct API URL.
- **Products don't appear after deploy:** verify the Render `/products` endpoint and ensure the frontend uses the exact Render URL.
- **Admin can't update products:** verify API URL, API availability and that JSON Server is running.
- **Render deployment fails:** verify Root Directory is `api`, Build Command is `npm install`, Start Command is `npm start`.
- **Netlify page not found:** confirm Base directory and Publish directory values.
# styleora
