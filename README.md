# Quirnom Assignment - E-commerce (Users & Merchants)

React (Vite) + raw CSS frontend, Express + TypeScript + MongoDB (Mongoose) backend, JWT auth, product CRUD, filters/sorting, pagination, Cloudinary image uploads.

## Tech
- Frontend: React (Vite, TS), raw CSS, React Router
- Backend: Express (TS, ESM), Mongoose, JWT, Zod, Multer, Cloudinary, Rate-limit
- DB: MongoDB Atlas
- Hosting: Frontend (Vercel/Netlify), Backend (Render/Railway)

## Local Setup
1) Prereqs: Node 18+, npm
2) Install dependencies
```bash
cd backend && npm i
cd ../frontend && npm i
```
3) Backend env
```bash
cd ../backend
cp .env.example .env
# set values
MONGO_URI=...
JWT_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
PORT=4000
CORS_ORIGIN=http://localhost:5173
```
4) Seed demo data
```bash
npm run seed
# creds:
# merchant@example.com / password123
# user@example.com     / password123
```
5) Run servers
```bash
# terminal A
cd backend
npm run dev

# terminal B
cd frontend
npm run dev
```
Open http://localhost:5173

## Features
- Auth: Register/Login (USER/MERCHANT), JWT, role-based APIs
- Products: list (filters: q/category/subcategory/price/location; sort: price/newest), pagination
- Merchant Dashboard: create/update/delete products, Cloudinary image upload
- Security: rate limiting, configurable CORS

## API (selected)
- POST /api/auth/register
- POST /api/auth/login
- GET  /api/products?q=&category=&subcategory=&minPrice=&maxPrice=&location=&sort=&page=&limit=
- GET  /api/products/:id
- GET  /api/products/me/list (MERCHANT)
- POST /api/products (MERCHANT)
- PUT  /api/products/:id (MERCHANT)
- DELETE /api/products/:id (MERCHANT)
- POST /api/upload/image (MERCHANT, multipart/form-data: file)

## Deploy
### MongoDB Atlas
- Create free cluster, get connection string; set `MONGO_URI` in backend env.

### Cloudinary
- Create free account, get `CLOUDINARY_*` from Dashboard; set in backend env.

### Backend (Render/Railway)
- Create new service from Git repo or connect folder; env vars:
  - `MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `PORT`, `CORS_ORIGIN=https://<your-frontend-domain>`
- Build & run command: `npm i && npm run dev` or use Dockerfile if needed.
- Note the deployed URL, e.g. `https://api.example.com`

### Frontend (Vercel/Netlify)
- Import project, set env `VITE_API_URL` to your backend URL.
- Build: Vite defaults (Vercel auto-detects), output: `dist`

## Nice-to-haves
- Toast notifications, skeleton loaders, 404/500 pages
- Admin analytics, wishlists, checkout, payments
- Tests (Jest for backend, React Testing Library)

