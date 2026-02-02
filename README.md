# Abera E-commerce

A production-ready e-commerce web app for **Abera**, a women's wear brand. Single-seller, one-of-a-kind products, WhatsApp-only purchases. Royal, minimalist design (white + deep purple #4B0082).

## Tech Stack

- **Backend:** Django 4+, Django REST Framework, JWT auth, Pillow, SQLite (dev) / PostgreSQL (prod)
- **Frontend:** React 18, React Router, Framer Motion, react-helmet-async, axios, Recharts, react-lazyload

## Project Structure

```
abera-ecommerce/
├── backend/                 # Django project
│   ├── abera/               # Main app (models, views, serializers, urls, admin)
│   ├── abera_project/       # Settings, root urls, wsgi
│   ├── manage.py
│   └── requirements.txt
├── frontend/                # React app
│   ├── public/
│   │   ├── index.html
│   │   ├── robots.txt
│   │   └── sitemap.xml      # Static fallback; use API /api/sitemap/ for dynamic
│   ├── src/
│   │   ├── components/      # Header, Footer, ProductCard, Carousel
│   │   ├── pages/           # Home, Category, ProductDetail, About, Contact, FAQ, Admin, 404
│   │   ├── services/        # API (axios)
│   │   └── styles/          # global + page/component CSS
│   └── package.json
└── README.md
```

## Local Setup

### Backend (Pipenv)

```bash
cd abera-ecommerce/backend
pipenv install
pipenv run python manage.py migrate
pipenv run python manage.py createsuperuser   # Create admin user for Django admin + API auth
pipenv run python manage.py seed_abera       # Seed 3 categories, 10 sample products
pipenv run python manage.py runserver
```

Or use a shell so you don’t need `pipenv run` each time:

```bash
cd abera-ecommerce/backend
pipenv install
pipenv shell
python manage.py migrate
python manage.py createsuperuser
python manage.py seed_abera
python manage.py runserver
```

Backend runs at **http://localhost:8000**.  
API: **http://localhost:8000/api/**  
Django Admin: **http://localhost:8000/admin/**

### Frontend

```bash
cd abera-ecommerce/frontend
npm install
npm start
```

Frontend runs at **http://localhost:3000**.

Set the API base URL if needed (default: `http://localhost:8000/api`):

```bash
# .env in frontend/
REACT_APP_API_URL=http://localhost:8000/api
```

### Environment (Backend)

Optional env vars (or use defaults in `abera_project/settings.py`):

- `SECRET_KEY` – Django secret (required in production)
- `DEBUG` – `True`/`False`
- `ALLOWED_HOSTS` – Comma-separated hosts
- `WHATSAPP_NUMBER` – e.g. `+1234567890` (used for “Buy Now” / Contact links)
- `SITE_BASE_URL` – e.g. `https://abera.example.com` (for sitemap and canonical URLs)
- `CORS_ORIGINS` – Comma-separated frontend origins (e.g. `http://localhost:3000`)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories/` | List categories |
| GET | `/api/categories/<slug>/` | Category detail |
| GET | `/api/products/` | List products (`?category=<slug>&sort=price_asc|price_desc|newest|name&search=<q>&page=1`) |
| GET | `/api/products/<slug>/` | Product detail (increments views) |
| GET | `/api/config/` | Public config (e.g. `whatsapp_number`) |
| GET | `/api/sitemap/` | Dynamic XML sitemap |
| GET | `/api/analytics/` | Basic stats (auth required) |
| POST | `/api/log-inquiry/` | Log WhatsApp inquiry (e.g. `product_slug`, `metadata`) |
| POST | `/api/auth/login/` | JWT login (`username`, `password`) → `access` token |
| POST | `/api/auth/refresh/` | JWT refresh |

Create/update/delete for products, categories, and discounts require **JWT** (header: `Authorization: Bearer <access>`).

## Deployment (Heroku)

### Backend

```bash
cd backend
git init
heroku create your-abera-api
heroku config:set SECRET_KEY="your-secret-key"
heroku config:set WHATSAPP_NUMBER="+1234567890"
heroku config:set ALLOWED_HOSTS="your-abera-api.herokuapp.com"
heroku addons:create heroku-postgresql:mini   # Optional: PostgreSQL
# If using PostgreSQL, set DATABASE_URL and use it in settings (e.g. dj-database-url)
git add .
git commit -m "Abera backend"
git push heroku main
# Heroku uses requirements.txt; generate it from Pipenv if you use Pipenv locally:
# pipenv run pip freeze > requirements.txt
heroku run python manage.py migrate
heroku run python manage.py createsuperuser
heroku run python manage.py seed_abera
```

### Frontend

Build and deploy the React app to a static host (e.g. Vercel, Netlify, or Heroku with `create-react-app` buildpack):

```bash
cd frontend
# Set REACT_APP_API_URL to your backend URL, e.g. https://your-abera-api.herokuapp.com/api
npm run build
# Deploy the `build/` folder
```

For Heroku (frontend as static app):

```bash
cd frontend
echo "web: npx serve -s build -l \$PORT" > Procfile
echo "build: npm run build" >> Procfile   # or use heroku-buildpack for Node
heroku create your-abera-app --buildpack https://github.com/mars/create-react-app-buildpack.git
heroku config:set REACT_APP_API_URL=https://your-abera-api.herokuapp.com/api
git add . && git commit -m "Frontend" && git push heroku main
```

## Features

- **Design:** White + deep purple (#4B0082), Playfair Display, minimal layout, Framer Motion animations
- **Products:** One-of-a-kind, no sizes/quantities; image, name, description, price, optional discount
- **Purchase:** “Buy Now” and Contact open WhatsApp with pre-filled message (no cart/payment on site)
- **Search:** Header search → `/categories/all?search=<query>`
- **SEO:** react-helmet-async (title, description, canonical, OG, Twitter), JSON-LD on product page, `/api/sitemap/`, robots.txt
- **Admin:** JWT login at `/admin/login`, dashboard at `/admin/dashboard` (products, categories, discounts, analytics); full CRUD via Django Admin

## Seed Data

After `python manage.py seed_abera`:

- **Categories:** Dresses, Tops, Outerwear
- **Products:** 10 sample items (e.g. Royal Velvet Evening Gown, Silk Midi Dress, Lace Cocktail Dress, …)

Add images and more products via **Django Admin** (`/admin/`).

## Security & Best Practices

- Use **HTTPS** and strong **SECRET_KEY** in production
- Set **DEBUG=False** and restrict **ALLOWED_HOSTS** and **CORS_ORIGINS**
- Admin and write API protected by JWT; no buyer accounts
- CSRF and input validation enabled; keep dependencies updated

## License

Proprietary. All rights reserved.
