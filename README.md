# ShopHub - E-Commerce Microservices Platform

Production-ready e-commerce application with microservices architecture deployed on Google Cloud Platform.

## 🚀 Live Application

**Frontend**: https://dhruvi-frontend-588700579228.asia-south1.run.app

## 🏗️ Architecture

- **Frontend**: React (Amazon-style UI)
- **Backend**: Node.js microservices
- **Database**: MongoDB Atlas
- **Cache**: Redis (Upstash)
- **Deployment**: Google Cloud Run
- **CI/CD**: GitHub Actions

## 📁 Structure

```
├── backend/services/
│   ├── user-service/
│   └── order-service/
├── frontend/
└── .github/workflows/
```

## 🛠️ Local Development

```bash
docker-compose up --build
```

## ☁️ Deployment

Automatic deployment on push to `main` branch via GitHub Actions.

**Manual deployment:**
```bash
cd backend/services/order-service
gcloud builds submit --tag gcr.io/project-dev-496407/order-service
gcloud run deploy dhruvi-backend-order-service --image gcr.io/project-dev-496407/order-service --region asia-south1
```

## 🔑 GitHub Secrets Required

- `GCP_PROJECT_ID`: project-dev-496407
- `GCP_SA_KEY`: Service account JSON key

---
**Built by Dhruvi** | DevOps Project 2026
