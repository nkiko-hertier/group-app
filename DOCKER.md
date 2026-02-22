# Docker Setup Guide - StudyHub

## Prerequisites

- Docker Desktop installed ([download here](https://www.docker.com/products/docker-desktop))
- Docker Compose (included with Docker Desktop)
- 2GB free disk space

Verify installation:
```bash
docker --version
docker-compose --version
```

---

## Quick Start (Development)

### 1. Configure Environment
```bash
cp .env.docker .env.local
```

Edit `.env.local` and add your Pusher credentials:
```bash
NEXT_PUBLIC_PUSHER_KEY=your_key
PUSHER_ID=your_id
PUSHER_SECRET=your_secret
PUSHER_CLUSTER=mt1
```

### 2. Build and Start
```bash
docker-compose build
docker-compose up
```

The app runs at `http://localhost:3000`

### 3. Stop the App
```bash
docker-compose down
```

---

## Quick Commands

| Command | Purpose |
|---------|---------|
| `docker-compose up` | Start all services |
| `docker-compose down` | Stop all services |
| `docker-compose build` | Rebuild images |
| `docker-compose logs` | View logs |
| `docker-compose logs -f app` | Follow app logs |
| `docker-compose ps` | Show running containers |
| `docker-compose exec app sh` | SSH into container |
| `docker-compose restart app` | Restart app |

---

## Environment Modes

### Development (SQLite - Default)
```bash
# Uses SQLite database stored in ./prisma/dev.db
docker-compose up

# Access app: http://localhost:3000
```

### Development with PostgreSQL
```bash
# Starts app + PostgreSQL database
docker-compose --profile dev up

# PostgreSQL connection: localhost:5432
# Database: studyhub_dev
# User: studyhub_user
# Password: dev_password
```

### Production (PostgreSQL)
```bash
# Copy environment file
cp .env.docker.prod .env.prod

# Edit with your Pusher credentials and database info
nano .env.prod

# Start with production profile
docker-compose --profile prod up

# Access app: http://localhost:3000
```

---

## Database Management

### View Database (SQLite)
```bash
# Inside container
docker-compose exec app sh
sqlite3 /app/prisma/dev.db

# View tables
.tables

# Exit
.quit
```

### Connect to PostgreSQL
```bash
# From your machine (if dev profile is running)
psql -h localhost -U studyhub_user -d studyhub_dev

# Password: dev_password (for dev) or your DB_PASSWORD (for prod)
```

### Reset Database
```bash
# Remove database volume
docker-compose down -v

# Rebuild and start
docker-compose up
```

### Run Prisma Migrations
```bash
# Inside container
docker-compose exec app npx prisma migrate deploy

# Generate Prisma client
docker-compose exec app npx prisma generate
```

---

## Building and Pushing to Registry

### Build Custom Image
```bash
docker build -t studyhub:latest .
```

### Tag for Docker Hub
```bash
docker tag studyhub:latest your-username/studyhub:latest
docker push your-username/studyhub:latest
```

### Build for Different Architectures
```bash
# For Apple Silicon (M1/M2/M3)
docker buildx build --platform linux/arm64 -t studyhub:latest .

# For AMD/Intel
docker buildx build --platform linux/amd64 -t studyhub:latest .

# For both (requires buildx setup)
docker buildx build --platform linux/amd64,linux/arm64 -t studyhub:latest .
```

---

## Troubleshooting

### Port Already in Use
```bash
# Use different port
PORT=3001 docker-compose up

# Or find and kill process
lsof -i :3000
kill -9 <PID>
```

### Database Connection Error
```bash
# View logs
docker-compose logs app

# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up
```

### Container Won't Start
```bash
# Check logs
docker-compose logs app

# Rebuild from scratch
docker-compose down -v
docker system prune -a
docker-compose build
docker-compose up
```

### Out of Disk Space
```bash
# Clean up Docker
docker system prune -a

# Remove all volumes
docker volume prune

# Check disk usage
docker system df
```

### Prisma Client Not Generated
```bash
# Generate inside container
docker-compose exec app npx prisma generate

# Or rebuild
docker-compose build --no-cache
```

---

## Production Deployment

### Deploy to AWS ECS
```bash
# Build and push to ECR
aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin <account>.dkr.ecr.us-east-1.amazonaws.com

docker tag studyhub:latest <account>.dkr.ecr.us-east-1.amazonaws.com/studyhub:latest
docker push <account>.dkr.ecr.us-east-1.amazonaws.com/studyhub:latest
```

### Deploy to Docker Hub Registry
```bash
docker login
docker tag studyhub:latest your-username/studyhub:latest
docker push your-username/studyhub:latest
```

### Deploy to DigitalOcean App Platform
```bash
# Push to DigitalOcean Registry
doctl registry login
docker tag studyhub:latest registry.digitalocean.com/your-registry/studyhub:latest
docker push registry.digitalocean.com/your-registry/studyhub:latest

# Then deploy via DigitalOcean console
```

### Deploy to Kubernetes
```bash
# Create deployment manifest
cat > k8s-deployment.yaml << EOF
apiVersion: apps/v1
kind: Deployment
metadata:
  name: studyhub
spec:
  replicas: 3
  selector:
    matchLabels:
      app: studyhub
  template:
    metadata:
      labels:
        app: studyhub
    spec:
      containers:
      - name: studyhub
        image: your-registry/studyhub:latest
        ports:
        - containerPort: 3000
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: studyhub-secrets
              key: database-url
        - name: PUSHER_ID
          valueFrom:
            secretKeyRef:
              name: studyhub-secrets
              key: pusher-id
        livenessProbe:
          httpGet:
            path: /
            port: 3000
          initialDelaySeconds: 40
          periodSeconds: 30
EOF

# Apply deployment
kubectl apply -f k8s-deployment.yaml
```

---

## Monitoring and Logging

### View Logs
```bash
# All services
docker-compose logs

# Specific service
docker-compose logs app

# Follow logs in real-time
docker-compose logs -f app

# Last 100 lines
docker-compose logs --tail 100 app

# With timestamps
docker-compose logs --timestamps app
```

### Check Container Health
```bash
docker-compose ps

# Shows STATUS column:
# Up (n minutes) - running
# Exited - crashed
# Unhealthy - health check failed
```

### Monitor Resources
```bash
# CPU, memory, disk usage
docker stats

# Or specific container
docker stats studyhub-app
```

---

## Advanced Configuration

### Custom Network
```yaml
networks:
  custom-network:
    driver: bridge
    ipam:
      config:
        - subnet: 172.20.0.0/16
```

### Volume Mount Options
```yaml
volumes:
  - ./data:/app/data:ro              # Read-only
  - ./data:/app/data:z               # SELinux (Linux)
  - ./data:/app/data:cached          # Mac performance
```

### Environment Variables Priority
1. `.env.local` (highest)
2. `.env.docker` or `.env.docker.prod`
3. Hardcoded in docker-compose.yml
4. Container defaults (lowest)

### Multi-Stage Build Optimization
The Dockerfile uses multi-stage builds:
1. **deps** - Install dependencies
2. **builder** - Build Next.js app
3. **runner** - Production-ready image

This reduces final image size from ~2GB to ~500MB.

---

## Security Best Practices

### Run as Non-Root User
Dockerfile includes:
```dockerfile
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001
USER nextjs
```

### Environment Variables
Never commit `.env.local` to git. Use `.env.example` instead.

### Container Scanning
```bash
# Scan for vulnerabilities
trivy image studyhub:latest

# Using Docker Scout (Docker Desktop)
docker scout cves studyhub:latest
```

### Minimal Base Image
Uses `node:18-alpine` (40MB) instead of `node:18` (900MB)

---

## Performance Optimization

### Build Cache
```bash
# Leverage Docker layer caching
docker-compose build

# Force rebuild
docker-compose build --no-cache
```

### Image Size
```bash
# Check image size
docker images | grep studyhub

# Analyze layers
docker history studyhub:latest
```

### Startup Time
Health checks ensure container is fully ready:
- 40 second initial delay
- 30 second check interval
- 3 retries before restart

---

## Useful Recipes

### One-Command Development Setup
```bash
cp .env.docker .env.local && \
docker-compose build && \
docker-compose up
```

### Backup Database
```bash
docker-compose exec postgres pg_dump -U studyhub_user studyhub > backup.sql
```

### Restore Database
```bash
docker-compose exec -T postgres psql -U studyhub_user studyhub < backup.sql
```

### Run Database Migrations
```bash
docker-compose exec app npx prisma migrate deploy
docker-compose exec app npx prisma db seed
```

### Execute Commands in Container
```bash
# Interactive shell
docker-compose exec app sh

# Run specific command
docker-compose exec app npm run build

# Without TTY (for CI/CD)
docker-compose exec -T app npm run build
```

---

## Docker Compose Profiles Explained

Profiles allow different service combinations:

```bash
# Default (no profile) - App with SQLite only
docker-compose up

# Dev profile - App + PostgreSQL for development
docker-compose --profile dev up

# Prod profile - PostgreSQL for production
docker-compose --profile prod up

# Multiple profiles
docker-compose --profile dev --profile prod up
```

---

## Integration with CI/CD

### GitHub Actions Example
```yaml
name: Docker Build and Push

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Set up Docker Buildx
        uses: docker/setup-buildx-action@v1
      
      - name: Build and push
        uses: docker/build-push-action@v2
        with:
          context: .
          push: true
          tags: ${{ secrets.DOCKER_REGISTRY }}/studyhub:latest
```

---

## Switching Between npm, pnpm, and yarn

The Dockerfile supports all package managers. Update these lines:

```dockerfile
# For pnpm
RUN npm install -g pnpm
COPY pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# For yarn
COPY yarn.lock ./
RUN yarn install --frozen-lockfile
```

---

## Next Steps

1. Start containers: `docker-compose up`
2. Visit: `http://localhost:3000`
3. Create a test group
4. Open app in another window and join
5. Test real-time chat with Pusher

For more info, see:
- `SETUP.md` - Installation guide
- `QUICK_START.md` - 2-minute quickstart
- `README.md` - Feature overview
