# StudyHub - Start Here

Welcome to StudyHub! This guide will help you get started with the easiest method.

---

## ⚡ 30-Second Quick Start

```bash
# Option 1: Easiest (with setup wizard)
bash scripts/docker-start.sh

# Option 2: One Make command
make quick-start

# Option 3: Traditional
docker-compose up
```

Open **http://localhost:3000** - Done! 🎉

---

## 📚 Documentation Guide

Choose your path:

### For Docker Users (Recommended)
- **New to Docker?** → `DOCKER_QUICK_REF.md` (Quick reference)
- **Want details?** → `DOCKER.md` (Complete guide)
- **Just want to run it?** → `DOCKER_SETUP.md` (Setup overview)

### For Traditional Setup (npm)
- **Quick 2-minute setup?** → `QUICK_START.md`
- **Full installation?** → `SETUP.md`
- **Need architecture details?** → `README.md` or `PROJECT_SUMMARY.md`

---

## 🎯 Choose Your Setup Method

### 🐳 Docker (Recommended - Easiest)

**Perfect if you have Docker Desktop**

```bash
bash scripts/docker-start.sh
# or: docker-compose up
# or: make up
```

See: `DOCKER_SETUP.md` or `DOCKER_QUICK_REF.md`

### 📦 Traditional (No Docker)

**Perfect if you prefer npm/Node.js directly**

```bash
npm install
npx prisma db push
npm run dev
```

See: `QUICK_START.md` or `SETUP.md`

---

## 📊 File Structure

```
StudyHub/
├── app/                          # Next.js application
│   ├── api/                     # API routes
│   ├── groups/                  # Group pages
│   └── page.tsx                 # Dashboard
├── components/                  # Reusable components
├── lib/                         # Utilities
├── prisma/                      # Database schema
├── scripts/                     # Automation scripts
├── docker-compose.yml          # Docker setup
├── Dockerfile                  # Container image
├── Makefile                    # Commands shortcuts
└── docs/
    ├── DOCKER_SETUP.md        # Docker overview
    ├── DOCKER_QUICK_REF.md    # Docker commands
    ├── DOCKER.md              # Docker detailed
    ├── QUICK_START.md         # npm quick start
    ├── SETUP.md               # npm detailed
    ├── README.md              # Features overview
    └── PROJECT_SUMMARY.md     # Architecture
```

---

## 🚀 Getting Started

### Step 1: Choose Your Method
- Docker? → Continue below
- npm? → Jump to "Traditional Setup"

### Step 2: Docker Setup (2 minutes)

```bash
# Copy environment file
cp .env.docker .env.local

# Add your Pusher keys to .env.local
# (Get free account at pusher.com)

# Start with Docker
docker-compose up
# or: make up
# or: bash scripts/docker-start.sh
```

### Step 3: Access the App
Open http://localhost:3000

### Step 4: Test It
1. Create a study group
2. Open another browser window
3. Join the group
4. Send messages (instant delivery!)

---

## 📱 Common Tasks

### View Logs
```bash
docker-compose logs -f
# or: make logs-follow
```

### SSH into Container
```bash
docker-compose exec app sh
# or: make shell
```

### Stop Everything
```bash
docker-compose down
# or: make down
# or: bash scripts/docker-stop.sh
```

### Reset Database
```bash
docker-compose down -v
docker-compose up
# or: make reset
```

### Run Migrations
```bash
docker-compose exec app npx prisma migrate deploy
# or: make migrate
```

---

## 🧬 Traditional Setup (npm)

If you prefer npm over Docker:

```bash
# 1. Install dependencies
npm install

# 2. Setup database
npx prisma db push

# 3. Start development server
npm run dev

# 4. Open http://localhost:3000
```

See `QUICK_START.md` for detailed instructions.

---

## 🌐 Environment Variables

### Development
Edit `.env.local` after copying `.env.docker`

### Production
Edit `.env.docker.prod` and use:
```bash
docker-compose --profile prod up
```

### Required Variables
```
NEXT_PUBLIC_PUSHER_KEY     # Get from pusher.com
PUSHER_ID                  # Get from pusher.com
PUSHER_SECRET             # Get from pusher.com
PUSHER_CLUSTER            # Your cluster (e.g., mt1)
```

---

## 🔍 Troubleshooting

**Can't connect to http://localhost:3000?**
- Check Docker is running: `docker ps`
- Check logs: `docker-compose logs app`
- Wait 40 seconds (initial startup delay)

**Port 3000 already in use?**
```bash
PORT=3001 docker-compose up
```

**Database error?**
```bash
docker-compose down -v
docker-compose up
```

**Lost? Full troubleshooting in `DOCKER.md` or `SETUP.md`**

---

## 📖 Full Documentation

| Document | For | Length |
|----------|-----|--------|
| **DOCKER_QUICK_REF.md** | Docker users (quick) | 290 lines |
| **DOCKER_SETUP.md** | Docker setup overview | 298 lines |
| **DOCKER.md** | Docker detailed guide | 550+ lines |
| **QUICK_START.md** | npm users (quick) | 173 lines |
| **SETUP.md** | npm detailed guide | 370 lines |
| **README.md** | Features & architecture | 245 lines |
| **PROJECT_SUMMARY.md** | Complete overview | 363 lines |

---

## 🎯 Next Steps

### After Starting the App

1. **Customize**: Edit colors in `app/globals.css`
2. **Add features**: Check `README.md` for ideas
3. **Deploy**: See DOCKER.md for production deployment
4. **Scale**: Use Kubernetes or Docker Swarm
5. **Monitor**: Add error tracking and analytics

---

## 🆘 Need Help?

1. Check the relevant documentation:
   - Docker issues? → `DOCKER.md`
   - npm issues? → `SETUP.md`
   - Feature questions? → `README.md`

2. Check source code comments

3. Review API routes in `app/api/`

4. Inspect component structure in `components/`

5. Check database schema in `prisma/schema.prisma`

---

## 🚀 Quick Command Reference

```bash
# DOCKER
docker-compose up              # Start
docker-compose down            # Stop
make up                        # Start (with Make)
make down                      # Stop (with Make)
bash scripts/docker-start.sh   # Interactive setup

# NPM
npm install                    # Install deps
npm run dev                    # Start dev server
npx prisma db push            # Setup database

# DATABASE
docker-compose exec app npx prisma migrate deploy   # Migrations
docker-compose exec app node scripts/seed.js        # Seed data

# LOGS & DEBUG
docker-compose logs -f         # View logs
docker-compose exec app sh    # SSH into container
docker ps                      # Show containers
```

---

## ✅ You're Ready!

**Your app is fully set up and ready to run.**

Choose your method:
- **Docker** (Recommended): `bash scripts/docker-start.sh` or `docker-compose up`
- **npm**: `npm install && npm run dev`

Then open http://localhost:3000 and start collaborating!

---

## 📞 Support

All questions answered in:
- `DOCKER_QUICK_REF.md` - Common Docker commands
- `DOCKER.md` - Detailed Docker guide
- `SETUP.md` - Installation troubleshooting
- `README.md` - Feature overview
- Source code comments

**Everything you need is already here. Happy studying! 📚**
