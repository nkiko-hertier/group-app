# Docker Quick Reference - StudyHub

## Absolute Quickest Start

```bash
# 1. Setup environment
cp .env.docker .env.local

# 2. Start
docker-compose up

# 3. Open http://localhost:3000
```

**Done in 30 seconds!**

---

## Common Commands

### Start & Stop
```bash
docker-compose up              # Start all services
docker-compose down            # Stop all services
docker-compose restart app     # Restart app
```

### View Status
```bash
docker-compose ps              # Show running containers
docker-compose logs -f         # Follow all logs
docker-compose logs -f app     # Follow app only
```

### With Make (even easier!)
```bash
make up                        # Start
make down                      # Stop
make logs-follow              # View logs
make shell                    # SSH into container
```

---

## One-Liners

```bash
# Start from scratch
docker-compose down -v && docker-compose build && docker-compose up

# Check if running
docker-compose ps

# View app logs
docker-compose logs app | tail -20

# Execute command in container
docker-compose exec app npm run build

# Database reset
docker-compose down -v

# Clean everything
docker system prune -a
```

---

## Using Make (Recommended)

```bash
make help              # Show all commands
make up                # Start development
make down              # Stop containers
make logs-follow       # View live logs
make shell             # SSH into app
make migrate           # Run migrations
make seed              # Populate sample data
make reset             # Reset everything
make clean             # Delete all
make rebuild           # Full rebuild
make test              # Run tests
```

---

## Production Mode

```bash
# With PostgreSQL
docker-compose --profile prod up

# With PostgreSQL and custom port
PORT=8080 DB_PASSWORD=secure123 docker-compose --profile prod up
```

---

## Development Mode

```bash
# Default (SQLite + hot reload)
docker-compose up

# With PostgreSQL (dev profile)
docker-compose --profile dev up
```

---

## Debugging

```bash
# View container logs
docker-compose logs app

# Check container health
docker-compose ps                    # Look at STATUS column
docker inspect studyhub-app | grep -A 5 Health

# Connect to database
docker-compose exec postgres psql -U studyhub_user -d studyhub_dev

# SSH into container
docker-compose exec app sh
# Inside container:
  ls -la                 # List files
  npm run build         # Run command
  exit                  # Leave

# Monitor resources
docker stats

# Check recent container exits
docker container ls -a
docker logs [container_id]
```

---

## Environment Variables

### Development (.env.docker)
```bash
cp .env.docker .env.local
# Edit with Pusher keys
```

### Production (.env.docker.prod)
```bash
cp .env.docker.prod .env.prod
# Edit with Pusher keys and DB password
docker-compose --profile prod up
```

---

## Images & Registry

```bash
# List local images
docker images | grep studyhub

# Build new image
docker build -t studyhub:v1 .

# Push to Docker Hub
docker tag studyhub:v1 username/studyhub:v1
docker push username/studyhub:v1

# Pull from registry
docker pull username/studyhub:latest
```

---

## Volumes & Data

```bash
# List volumes
docker volume ls

# View volume location
docker volume inspect studyhub_postgres_data

# Delete volume (removes data!)
docker volume rm studyhub_postgres_data

# Backup database
docker-compose exec postgres pg_dump -U studyhub_user studyhub > backup.sql

# Restore database
cat backup.sql | docker-compose exec -T postgres psql -U studyhub_user studyhub
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `PORT=3001 docker-compose up` |
| Container won't start | `docker-compose logs app` |
| Database error | `docker-compose down -v && docker-compose up` |
| Out of disk | `docker system prune -a` |
| Need to rebuild | `docker-compose build --no-cache` |
| Slow startup | Wait 40s (health check startup delay) |

---

## For Mac/Apple Silicon

```bash
# Ensure correct platform
docker buildx build --platform linux/arm64 -t studyhub:latest .

# Or use compose (auto-detects)
docker-compose up
```

---

## For Linux

```bash
# If docker-compose not found
docker compose up    # (Docker v20.10+)
# or
sudo apt install docker-compose
docker-compose up
```

---

## Quick Test

```bash
# After `docker-compose up`:

# 1. Check health
curl http://localhost:3000

# 2. View logs
docker-compose logs app

# 3. Create test group at http://localhost:3000

# 4. Join group in another browser window

# 5. Test chat messages appear instantly
```

---

## Keep It Running

```bash
# Run in background
docker-compose up -d

# View logs later
docker-compose logs -f

# Stop when done
docker-compose down
```

---

## Remove Everything

```bash
# Containers only
docker-compose down

# Containers + volumes (deletes all data!)
docker-compose down -v

# All Docker resources
docker system prune -a
```

---

## See Also

- Full guide: `DOCKER.md`
- Setup: `SETUP.md`
- Quick start: `QUICK_START.md`
