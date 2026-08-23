# SURYA Multicuisine Restaurant — Full-Stack MERN App

A responsive restaurant homepage (React + Redux Toolkit) backed by a
Node/Express API with login, signup, and order history — built for the
MERN Stack Developer Intern technical assessment (SURYA Group of Companies).

**Live site:** _add your deployed frontend link here_
**API:** _add your deployed backend link here (if deployed)_
**Repo:** _add your GitHub repo link here_

## Technologies Used

**Frontend**
- **React 18** (Vite) — component-based UI
- **Redux Toolkit + React-Redux** — global state for cart, theme (dark/light),
  and authentication (user, login token)
- **React Router v6** — routing for Home, Login, Register, password recovery,
  Profile / My Orders, and Order Confirmation
- **HTML5 / CSS3** — semantic markup, CSS custom properties for theming

**Backend**
- **Node.js + Express** — REST API for auth, dishes, offers, testimonials, orders
- **A simple local JSON file as the database** (`server/data/db.json`,
  created automatically on first run) — no cloud account or setup required.
  Stores registered users and placed orders, and survives server restarts.
- **JWT (jsonwebtoken) + bcryptjs** — signup/login, password hashing, and
  route protection
- **CORS + dotenv** for local dev config

There's no external database service to sign up for — everything runs
locally out of the box.

## How to Run the Project

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
```

Open `server/.env` and set `JWT_SECRET` to any random text (this just signs
login sessions — it can be anything, e.g. `surya123secretkey456`).

```bash
npm run dev
```

You should see `SURYA API running at http://localhost:5000`. A
`server/data/db.json` file is created automatically the first time someone
registers or places an order.

### 2. Frontend

In a second terminal:

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

### Running both together

From the project root: `npm run dev:full` starts both servers with
labeled, color-coded logs.

Requires Node.js 18+.

### Deploying the API for Netlify

Netlify hosts the Vite frontend, but it does not run the Express server in
`server/`. Deploy the backend separately on Render using the included
`render.yaml`, then add this Netlify environment variable and redeploy:

```text
VITE_API_URL=https://your-render-service.onrender.com/api
```

Set `FRONTEND_URL` on Render to your Netlify site URL. Without this API
deployment and environment variable, login, orders, and password recovery
cannot work on the live site.

## How Login & My Orders Work

- **Sign Up** (`/register`) creates an account — name, email, phone
  (optional), password. Passwords are hashed with bcrypt before storing.
- **Log In** (`/login`) returns a token that's kept in the browser and
  attached to future requests.
- **Forgot password** (`/forgot-password`) creates a reset link valid for 15
  minutes. The demo returns the link on screen; production should deliver it
  through an email provider.
- **Checkout requires login.** If you try to check out while logged out,
  you're sent to `/login` and brought straight back to finish the order.
- **Profile page** (`/profile`, click the account icon → "My Orders" once
  logged in) shows your account details and every order you've placed:
  order ID, which restaurant it's from, the dishes and quantities, total
  cost, status, and date/time.

## How to Add New Dishes

Dishes live as a plain array in **`server/data/dishes.js`** — no database
edits needed. To add a dish, add an object to that array:

```js
{
  id: 'd9',                 // must be unique
  name: 'Chilli Garlic Noodles',
  category: 'Mains',         // must match one of: Starters, Mains, Breads & Rice, Desserts
  description: 'Wok-tossed noodles in a fiery garlic-chilli sauce.',
  price: 289,
  image: 'https://images.unsplash.com/photo-xxxxxxx?q=80&w=600&auto=format&fit=crop',
}
```

Save the file and restart the backend (`npm run dev` restarts automatically
on save since it uses `nodemon`) — the new dish appears in the Popular
Dishes section and becomes orderable immediately.

There's a second copy of this data at `src/data/dishes.js`, used only as a
fallback if the frontend can't reach the backend (so the site still demos
if you only run `npm run dev` on the frontend). Add the same dish there too
if you want it to show up in that offline fallback mode as well — otherwise
it's optional.

## API Endpoints

| Method | Endpoint                | Auth | Description                                  |
|--------|--------------------------|------|-----------------------------------------------|
| GET    | `/api/health`            | –    | Health check                                  |
| POST   | `/api/auth/register`     | –    | Create an account — `{ name, email, password, phone? }` |
| POST   | `/api/auth/login`        | –    | Log in — `{ email, password }` → `{ token, user }` |
| POST   | `/api/auth/forgot-password` | – | Create a 15-minute password reset link — `{ email }` |
| POST   | `/api/auth/reset-password` | – | Set a new password — `{ token, password }` |
| GET    | `/api/auth/me`           | ✅   | Current user profile                          |
| GET    | `/api/dishes`            | –    | All dishes (optional `?category=`)            |
| GET    | `/api/dishes/:id`        | –    | Single dish                                   |
| GET    | `/api/offers`            | –    | Current offers                                |
| GET    | `/api/testimonials`      | –    | Customer reviews                              |
| POST   | `/api/orders`            | ✅   | Place an order — `{ items: [{id, qty}], customer }` |
| GET    | `/api/orders/myorders`   | ✅   | The logged-in user's order history            |
| GET    | `/api/orders/:id`        | ✅   | One order (must belong to the requester)      |

Routes marked ✅ require an `Authorization: Bearer <token>` header, returned
from register/login.

## Project Structure

```
src/
  api/            # client.js — fetch wrapper (attaches login token when present)
  components/     # Navbar, CartDrawer, DishCard, ProtectedRoute, etc.
  pages/          # HomePage, LoginPage, RegisterPage, ProfilePage,
                   # OrderConfirmationPage
  store/
    store.js
    slices/       # cartSlice, themeSlice, authSlice (Redux Toolkit)
  data/           # Local fallback content (used if the API is offline)
  hooks/          # useReveal (scroll animation), useApiData (fetch + fallback)
  App.jsx         # Route definitions
  main.jsx        # Redux Provider + BrowserRouter
  index.css

server/
  data/
    dishes.js     # Edit this to add/remove menu items
    offers.js
    testimonials.js
    store.js      # Local JSON-file database helpers
    db.json       # Auto-created on first run — users & orders (gitignored)
  middleware/auth.js
  routes/         # auth, dishes, offers, testimonials, orders
  server.js
```

## Key Features Implemented

**All required homepage sections:** responsive navbar, hero banner, about
us, 8 popular dishes with filtering, special offers, why-choose-us, gallery,
3 testimonials, contact & location (with embedded map), footer.

**Responsive design:** fluid layouts from mobile → tablet → desktop.

**State management:** Redux Toolkit for cart, theme, and auth.

**Accounts & order history:**
- Signup/login with hashed passwords and session tokens
- Placing an order and viewing "My Orders" require login
- Profile page with account details and full order history (order ID,
  restaurant, items, cost, status, date)
- Order confirmation page after checkout

**Other bonus features:**
- Dark mode toggle (persisted to `localStorage`)
- Menu filtering by category
- Shopping cart UI — add, adjust quantity, remove, running total
- Scroll-reveal animations (`prefers-reduced-motion` respected)
- Graceful image fallback for broken food photos

## Design Notes

Palette and type choices live as CSS custom properties in
`src/index.css` — a "spice market" theme (ink charcoal, ivory, turmeric
gold, chili red, curry green, deep maroon) chosen to avoid the generic
cream/terracotta restaurant template look.

## Notes on Scope

- The "database" is a JSON file on disk rather than a hosted database —
  intentional, to keep setup to `npm install` with no external accounts.
  Swapping in MongoDB/Postgres later would mean replacing
  `server/data/store.js`'s functions with real queries — the routes
  wouldn't need to change.
- Images are placeholder/royalty-free stock photos, not the restaurant's
  actual photography.
- Deploying the backend: most Node hosts (Render, Railway, Fly.io) work,
  but note their filesystems are often ephemeral — `db.json` may reset on
  redeploy unless you attach a persistent disk. Fine for a local demo;
  worth knowing before deploying live.
- Since this is a multi-route React Router app, static hosts (Vercel/
  Netlify) need an SPA rewrite rule so refreshing `/profile` etc. doesn't 404.
