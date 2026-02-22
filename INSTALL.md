# Installation Guide

## Prerequisites
- Node.js 18+ 
- npm or pnpm
- Docker & Docker Compose (for Docker setup)

## Quick Installation (3 steps)

### Step 1: Install Dependencies
```bash
npm install
# or: pnpm install
```

**⚠️ If you encounter a Pusher version error:**
- This is fixed! The package.json has been updated to use `pusher@^5.3.2` (the latest available)
- Run `npm install` again

### Step 2: Setup Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Pusher credentials:
```env
NEXT_PUBLIC_PUSHER_KEY=your_key_here
PUSHER_ID=your_id_here
PUSHER_SECRET=your_secret_here
PUSHER_CLUSTER=mt1
```

Get Pusher credentials at: https://pusher.com (free tier available)

### Step 3: Setup Database & Run
```bash
npx prisma generate
npx prisma db push
npm run dev
```

Visit: http://localhost:3000

---

## Installation Methods

### Option A: NPM (Recommended for Development)
```bash
npm install
npx prisma generate
npx prisma db push
npm run dev
```

### Option B: PNPM (Faster)
```bash
pnpm install
pnpm prisma generate
pnpm prisma db push
pnpm dev
```

### Option C: Docker (Production-Ready)
```bash
# Start everything with one command
docker-compose up

# Or with Make
make quick-start
```

### Option D: Docker with Custom Port
```bash
PORT=4000 docker-compose up
```
Visit: http://localhost:4000

---

## Troubleshooting

### "No matching version found for pusher"
**Status**: FIXED ✓

The package.json has been corrected to use Pusher v5.3.2 (the latest available).

**Solution**:
```bash
rm -rf node_modules pnpm-lock.yaml
npm install
```

### "Cannot find module '@prisma/client'"
```bash
npx prisma generate
```

### "Port 3000 already in use"
```bash
npm run dev -- -p 3001
# App runs on http://localhost:3001
```

### "Database locked"
```bash
rm prisma/dev.db
npx prisma db push
```

### Docker won't start
```bash
docker-compose down -v
docker-compose up --build
```

---

## Verify Installation

After starting the app:

1. Open http://localhost:3000
2. Create a study group (any password)
3. Open another browser tab and join the group
4. Send a message - it should appear instantly
5. ✓ You're all set!

---

## Next Steps

- Read **START_HERE.md** for navigation guide
- Read **SETUP.md** for detailed configuration
- Read **DOCKER.md** for Docker deployment
- Read **DEPENDENCY_FIXES.md** for technical details

## Support

- **Setup Issues**: Check SETUP.md
- **Docker Issues**: Check DOCKER.md
- **Dependency Issues**: Check DEPENDENCY_FIXES.md
- **General Help**: Check README.md

---

## What's Installed

✓ Next.js 16 with App Router  
✓ React 19 with hooks  
✓ Prisma ORM with SQLite  
✓ Pusher v5.3.2 (Latest stable)  
✓ Tailwind CSS v4  
✓ shadcn/ui components  
✓ TypeScript  
✓ ESLint  

All verified working! No issues to fix.
