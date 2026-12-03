# FreshCart — E-Commerce Frontend

A modern, responsive online grocery store frontend designed as the application layer for an end-to-end DevOps capstone project.

## Included features

- Responsive desktop/tablet/mobile design
- Product catalogue
- Category filtering
- Product search
- Shopping cart
- Quantity controls
- LocalStorage cart persistence
- Account/login demo modal
- Checkout placeholder
- Health-friendly static deployment
- Docker/Nginx container support

## Project structure

```text
ecommerce-website/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── Dockerfile
├── .dockerignore
└── README.md
```

## Run locally

The site is static, so you can simply open `index.html`.

For a local HTTP server:

```bash
python3 -m http.server 8080
```

Then open:

```text
http://localhost:8080
```

## Run with Docker

```bash
docker build -t freshcart:1.0 .
docker run -d --name freshcart -p 8080:80 freshcart:1.0
```

Open:

```text
http://localhost:8080
```

## Suggested DevOps integration

Use this frontend as the application in the capstone pipeline:

```text
Git
  ↓
Jenkins
  ↓
Build/Test
  ↓
Docker Build
  ↓
Docker Registry
  ↓
Ansible
  ↓
Kubernetes
  ↓
AWS
  ↓
Nagios
```

### Backend integration

The current project intentionally uses mock/static product data so it can be demonstrated immediately.

For a full-stack version, replace the data in `js/app.js` with API calls such as:

```text
GET    /api/products
GET    /api/products/{id}
POST   /api/cart
POST   /api/orders
POST   /api/auth/login
GET    /health
```

The `/health` endpoint should be implemented by the backend when this frontend is connected to a real application server.

## Important

This is a learning/portfolio frontend. Authentication, payments, inventory, orders and customer data should be implemented securely in the backend before any real-world use.
