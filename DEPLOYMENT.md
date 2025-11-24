# 🚀 Deployment Guide - Smart Credit Score Simulator

This guide covers deploying your Smart Credit Score Simulator to production.

---

## 📋 Pre-Deployment Checklist

Before deploying, ensure:

- ✅ All features tested locally
- ✅ Environment variables documented
- ✅ Database migrations tested
- ✅ API endpoints verified
- ✅ Frontend build succeeds
- ✅ Security measures in place
- ✅ Error handling implemented
- ✅ CORS configured for production

---

## 🌐 Deployment Options

### Option 1: Vercel (Frontend) + Render (Backend) + Neon (Database)

**Recommended for beginners. All free tiers available.**

#### 1. Deploy Database (Neon)

1. **Sign up at [neon.tech](https://neon.tech)**
2. **Create a new project**
   - Name: `credit-simulator-db`
   - Region: Choose closest to your users
3. **Get connection string**
   - Format: `postgresql://user:pass@host/dbname?sslmode=require`
4. **Save for later** (you'll need this for backend)

#### 2. Deploy Backend (Render)

1. **Sign up at [render.com](https://render.com)**
2. **New Web Service**
   - Connect your GitHub repository
   - Root directory: `backend`
   - Environment: `Docker`
   - Instance type: Free
3. **Configure environment variables:**
   ```
   DATABASE_URL=your_neon_connection_string
   SECRET_KEY=generate_a_random_32_char_string
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   ```
4. **Build command:** (handled by Dockerfile)
5. **Start command:**
   ```bash
   alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
   ```
6. **Deploy** and wait for build
7. **Copy your backend URL** (e.g., `https://your-app.onrender.com`)

#### 3. Deploy Frontend (Vercel)

1. **Sign up at [vercel.com](https://vercel.com)**
2. **Import project** from GitHub
3. **Configure build settings:**
   - Framework preset: Vite
   - Root directory: `frontend`
   - Build command: `npm run build`
   - Output directory: `dist`
4. **Add environment variable:**
   ```
   VITE_API_URL=your_render_backend_url
   ```
5. **Deploy**
6. **Your app is live!** 🎉

#### 4. Update Backend CORS

In `backend/main.py`, add your Vercel URL to origins:
```python
origins = [
    "https://your-app.vercel.app",
    "http://localhost:5173",
]
```
Redeploy backend.

---

### Option 2: Railway (All-in-One)

**Single platform for everything. Simple deployment.**

#### 1. Sign up at [railway.app](https://railway.app)

#### 2. Create New Project
- From GitHub repo
- Select your repository

#### 3. Add PostgreSQL Service
- Click "New"
- Select "Database"
- Choose "PostgreSQL"
- Railway will provide connection URL

#### 4. Configure Backend Service
- Select backend folder
- Add environment variables:
  ```
  DATABASE_URL=${{Postgres.DATABASE_URL}}
  SECRET_KEY=your_random_secret_key
  ALGORITHM=HS256
  ACCESS_TOKEN_EXPIRE_MINUTES=30
  ```
- Build command: (Docker handles it)
- Start command:
  ```bash
  alembic upgrade head && uvicorn main:app --host 0.0.0.0 --port $PORT
  ```

#### 5. Configure Frontend Service
- Select frontend folder
- Add environment variable:
  ```
  VITE_API_URL=${{Backend.RAILWAY_PUBLIC_DOMAIN}}
  ```
- Build command: `npm run build`
- Start command: `npm run preview`

#### 6. Generate Domains
- Railway provides domains for each service
- Update CORS in backend with frontend domain

---

### Option 3: AWS (Production-Grade)

**For maximum control and scalability.**

#### 1. Deploy Database (RDS)

1. **Create RDS PostgreSQL instance**
   - Engine: PostgreSQL 15
   - Template: Free tier (or Production)
   - DB instance identifier: `credit-simulator-db`
   - Master username: `admin`
   - Master password: (create strong password)
   - Public access: Yes (for initial setup)
   - Security group: Allow PostgreSQL (5432)

2. **Get connection details:**
   ```
   Host: your-instance.region.rds.amazonaws.com
   Port: 5432
   Database: postgres
   ```

#### 2. Deploy Backend (ECS/Fargate)

1. **Create ECR repository:**
   ```bash
   aws ecr create-repository --repository-name credit-simulator-backend
   ```

2. **Build and push Docker image:**
   ```bash
   cd backend
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin your-account.dkr.ecr.us-east-1.amazonaws.com
   docker build -t credit-simulator-backend .
   docker tag credit-simulator-backend:latest your-account.dkr.ecr.us-east-1.amazonaws.com/credit-simulator-backend:latest
   docker push your-account.dkr.ecr.us-east-1.amazonaws.com/credit-simulator-backend:latest
   ```

3. **Create ECS cluster and service**
   - Fargate serverless
   - Load balancer: Application Load Balancer
   - Target group: HTTP 8000
   - Environment variables: Add all env vars

#### 3. Deploy Frontend (S3 + CloudFront)

1. **Build frontend:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Create S3 bucket:**
   ```bash
   aws s3 mb s3://credit-simulator-frontend
   aws s3 sync dist/ s3://credit-simulator-frontend --acl public-read
   ```

3. **Configure bucket for static hosting:**
   - Properties → Static website hosting
   - Index document: `index.html`
   - Error document: `index.html` (for SPA routing)

4. **Create CloudFront distribution:**
   - Origin: S3 bucket
   - Viewer protocol: Redirect HTTP to HTTPS
   - Default root object: `index.html`
   - Error pages: 404 → /index.html (200)

5. **Update frontend env and rebuild:**
   ```
   VITE_API_URL=your_alb_dns_name
   ```

---

## 🔒 Security Considerations

### Production Environment Variables

**Backend (.env):**
```env
# Database
DATABASE_URL=postgresql://user:pass@host:5432/dbname?sslmode=require

# JWT Security
SECRET_KEY=use_a_cryptographically_random_64_character_string
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# CORS
ALLOWED_ORIGINS=https://yourdomain.com,https://www.yourdomain.com
```

**Generate secure SECRET_KEY:**
```bash
# Python
python -c "import secrets; print(secrets.token_urlsafe(64))"

# OpenSSL
openssl rand -base64 64
```

### HTTPS/SSL

- **Always use HTTPS in production**
- Vercel/Railway: Automatic SSL
- AWS: Use ACM certificates with ALB/CloudFront
- Custom domain: Configure SSL certificate

### Database Security

- **Use SSL connections** (`sslmode=require`)
- **Strong passwords** (20+ characters)
- **Restrict IP access** (security groups)
- **Regular backups** enabled
- **Separate read/write credentials** (if applicable)

### CORS Configuration

Update `backend/main.py`:
```python
origins = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
    # Remove localhost in production
]
```

### Rate Limiting

Add to `backend/main.py` (optional):
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

@app.post("/api/simulate")
@limiter.limit("10/minute")
async def run_simulation(...):
    ...
```

---

## 📊 Database Migrations in Production

### Initial Setup

1. **Connect to production database:**
   ```bash
   export DATABASE_URL="your_production_database_url"
   ```

2. **Run migrations:**
   ```bash
   cd backend
   alembic upgrade head
   ```

### Adding New Migrations

1. **Develop locally:**
   ```bash
   # Make model changes
   # Generate migration
   alembic revision --autogenerate -m "Description"
   # Test migration
   alembic upgrade head
   alembic downgrade -1
   alembic upgrade head
   ```

2. **Commit migration files:**
   ```bash
   git add alembic/versions/*.py
   git commit -m "Add migration: description"
   git push
   ```

3. **Deploy will auto-run migrations** (if start command includes `alembic upgrade head`)

---

## 🔍 Monitoring & Logging

### Application Logs

**Render/Railway:**
- Built-in log viewer
- Real-time streaming
- Search and filter

**AWS:**
- CloudWatch Logs
- Log groups per service
- Alarms for errors

### Error Tracking

Consider integrating:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Datadog** - Full observability

**Example Sentry setup:**
```python
# backend/main.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn="your_sentry_dsn",
    integrations=[FastApiIntegration()],
)
```

### Performance Monitoring

- Response time tracking
- Database query performance
- API endpoint analytics
- User metrics

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Render
        env:
          RENDER_API_KEY: ${{ secrets.RENDER_API_KEY }}
          RENDER_SERVICE_ID: ${{ secrets.RENDER_SERVICE_ID }}
        run: |
          curl -X POST \
            "https://api.render.com/v1/services/${RENDER_SERVICE_ID}/deploys" \
            -H "Authorization: Bearer ${RENDER_API_KEY}" \
            -H "Content-Type: application/json"

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## 🧪 Testing Before Deployment

### Backend Tests

```bash
cd backend
pytest tests/
```

### Frontend Tests

```bash
cd frontend
npm test
npm run build  # Ensure build succeeds
```

### Integration Tests

```bash
# Test API endpoints
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

---

## 📈 Scaling Considerations

### Database Scaling
- **Vertical:** Increase instance size
- **Horizontal:** Read replicas
- **Connection pooling:** PgBouncer

### Backend Scaling
- **Auto-scaling:** Based on CPU/memory
- **Load balancing:** Distribute traffic
- **Caching:** Redis for session storage

### Frontend Scaling
- **CDN:** CloudFront, Cloudflare
- **Asset optimization:** Image compression
- **Code splitting:** Lazy loading

---

## 🆘 Troubleshooting Deployment

### Common Issues

#### "Database connection failed"
- Check DATABASE_URL format
- Verify database is accessible
- Check SSL mode requirement
- Verify credentials

#### "CORS error in production"
- Add production URL to CORS origins
- Verify URL format (no trailing slash)
- Check HTTPS vs HTTP
- Clear browser cache

#### "Build failed"
- Check Node/Python version compatibility
- Verify all dependencies in package.json/requirements.txt
- Check for TypeScript errors
- Review build logs

#### "Migrations failed"
- Verify database connection
- Check migration files
- Run migrations manually
- Review Alembic logs

---

## ✅ Post-Deployment Checklist

After deployment, verify:

- ✅ Frontend loads correctly
- ✅ Can register new account
- ✅ Can login
- ✅ Can run simulation
- ✅ Charts display properly
- ✅ History saves correctly
- ✅ Logout works
- ✅ Protected routes work
- ✅ Mobile responsive
- ✅ SSL certificate valid
- ✅ No console errors
- ✅ API responses fast (<200ms)

---

## 🌟 Custom Domain Setup

### Vercel (Frontend)

1. Go to project settings
2. Add domain: `www.yourdomain.com`
3. Add DNS records (Vercel provides)
4. Wait for SSL provisioning

### Render (Backend)

1. Project settings → Custom Domain
2. Add `api.yourdomain.com`
3. Add CNAME record pointing to Render
4. SSL auto-provisioned

### Update CORS and Environment

```python
# backend/main.py
origins = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
]
```

```env
# frontend/.env
VITE_API_URL=https://api.yourdomain.com
```

---

## 📚 Additional Resources

- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Neon Docs](https://neon.tech/docs)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)

---

## 🎉 Your App is Live!

Congratulations! Your Smart Credit Score Simulator is now deployed and accessible to users worldwide.

**Next steps:**
- Share with users
- Monitor performance
- Gather feedback
- Iterate and improve

---

*Need help? Check the main [README.md](README.md) or [SETUP.md](SETUP.md)*

