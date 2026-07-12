# Trove

A production-quality React application built as a university final project. Trove is a
small product catalogue app: it pulls live inventory from a real REST API
([fakestoreapi.com](https://fakestoreapi.com)), supports search/filtering, favorites and a cart
via Redux Toolkit, fake JWT authentication, a protected profile page, and a form that publishes a
new product with a real POST request.

## Features

- **Home / Products / Product detail / Profile / Login** pages via React Router, including a
  dynamic `/products/:id` route and a protected `/profile` route
- **Light/Dark theme** via Context API, persisted to `localStorage`
- **Fake JWT authentication** against `fakestoreapi.com/auth/login`, persisted across refreshes
- **Cart & Favorites** state via Redux Toolkit (two slices, selectors, and actions)
- **Search + category filter** on the Products page, demonstrating controlled inputs and
  lifting state up between sibling components
- **React Hook Form** login with required/length/email-style validation and inline errors
- **A second, `useState`-driven controlled form** on the Profile page that performs a real POST
  request (create a product) and shows success/error/loading states, plus a confirmation Modal
- **Two custom hooks**: `useFetch` (loading/error/success for GET requests) and
  `useLocalStorage` (persisted state), both used throughout the app
- **Reusable Button, Card, and Modal components**
- **Framer Motion** animations on page transitions, cards, buttons, and the modal
- **3 React Testing Library test suites** (Button, Card, Login validation) — all passing
- **ESLint + Prettier** configured; `npm run build` succeeds cleanly

## Tech stack

React 18 · Vite · React Router DOM · Context API · Redux Toolkit · React Hook Form · Axios ·
Framer Motion · ESLint · Prettier · Vitest + React Testing Library

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build      # production build (outputs to dist/)
npm run preview    # preview the production build locally
npm run test       # run the test suite once
npm run test:watch # run tests in watch mode
npm run lint        # lint the codebase
npm run format      # format with Prettier
```

### Demo login

The login page hits the real `fakestoreapi.com` auth endpoint. Use the API's public demo account:

- Username: `mor_2314`
- Password: `83r5^_`

## Folder structure

```
src/
  components/     Button, Card, Modal, Navbar, Footer, Spinner, ErrorAlert, ProtectedRoute
  pages/          Home, Products (+ SearchBar/CategoryFilter/ProductGrid), ProductDetail,
                  Profile, Login, NotFound
  hooks/          useFetch, useLocalStorage
  context/        ThemeContext, AuthContext
  redux/          store.js, slices/cartSlice.js, slices/favoritesSlice.js
  services/       api.js (Axios instance + GET/POST helpers)
  layouts/        MainLayout
  routes/         AppRoutes
  tests/          Button.test.jsx, Card.test.jsx, Login.test.jsx
  setupTests.js
```

## Deployment

The app is a static Vite build, so it deploys to any static host.

### Vercel

1. Push the project to a GitHub repo.
2. Import the repo in Vercel → it auto-detects Vite.
3. Build command: `npm run build`, Output directory: `dist`.
4. Deploy.

### Netlify

1. Push the project to a GitHub repo (or drag-and-drop the `dist/` folder after `npm run build`
   for a manual deploy).
2. New site from Git → select the repo.
3. Build command: `npm run build`, Publish directory: `dist`.
4. Deploy.

## Grading checklist

- ✅ Project setup (Vite, ESLint, Prettier, clean folder structure, modern ES6 syntax)
- ✅ Components (Button, Card, Modal — props, children, conditional rendering)
- ✅ JSX — array rendering with proper `key` props (categories, products, cart items)
- ✅ Props & children — used throughout Card, Modal, MainLayout, ProtectedRoute
- ✅ Conditional rendering — loading/error/success states, favorites, cart empty state
- ✅ Lists with `key` — Products grid, Home categories, Profile cart list
- ✅ `useState` — search/filter, Login/Profile forms, Modal open state
- ✅ Controlled inputs — SearchBar, CategoryFilter, Login form, Profile "new product" form
- ✅ Lifting state up — search/category state shared between SearchBar, CategoryFilter,
  ProductGrid
- ✅ `useEffect` (with dependency arrays and cleanup) — `useFetch`, `useLocalStorage`, Modal's
  Escape-key listener
- ✅ Context API — `ThemeContext`, `AuthContext`
- ✅ Axios — `src/services/api.js`
- ✅ Loading state — `Spinner` on Products/ProductDetail
- ✅ Error state — `ErrorAlert` with retry
- ✅ React Router — Home/Products/Profile + more, `NavLink` navigation
- ✅ `useParams` — `ProductDetail`
- ✅ `useNavigate` — `ProductDetail`, `Navbar`, `Login`
- ✅ Protected Route — `/profile` redirects to `/login` when unauthenticated
- ✅ React Hook Form — `Login`
- ✅ Validation — required, min length, inline error messages
- ✅ Custom Hook — `useFetch`, `useLocalStorage`
- ✅ Login / Logout — `AuthContext`
- ✅ JWT / localStorage — token persisted via `useLocalStorage`
- ✅ GET request — product list & detail
- ✅ POST request — login, create product
- ✅ Testing — 3 RTL suites, all passing
- ✅ Framer Motion — page transitions, cards, buttons, modal
- ✅ Deployment ready — `npm run build` verified to succeed
- ✅ Redux Toolkit — `cartSlice`, `favoritesSlice`, used on Products/ProductDetail/Profile
