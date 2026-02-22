# StudyHub - Quick Start (Copy & Paste)

## One-Liner Setup

```bash
npm install && npx prisma generate && npx prisma db push && npm run dev
```

Then visit: **http://localhost:3000**

---

## Create Environment File

```bash
cat > .env.local << 'EOF'
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_PUSHER_KEY=your_key_here
PUSHER_ID=your_id_here
PUSHER_SECRET=your_secret_here
NEXT_PUBLIC_PUSHER_CLUSTER=mt1
EOF
```

---

## Get Pusher Credentials (5 min)

1. Go to: https://pusher.com
2. Sign up → Create app → Get Keys
3. Copy & paste into `.env.local`

---

## Commands Reference

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# View database
npx prisma studio

# Reset database (WARNING: deletes all data)
npx prisma migrate reset

# Seed sample data
node scripts/seed.js

# Generate Prisma types
npx prisma generate

# Check database status
npx prisma db execute --stdin
```

---

## How to Use the App

### Create Group
1. Click "Create New Group"
2. Fill form → Click "Create"
3. Share student code with others

### Join Group
1. Click "Join Existing Group"
2. Enter: student code, name, password
3. Click "Join"

### Chat
1. Type message
2. Press Enter
3. Message appears instantly for all members

---

## Deploy to Vercel

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit"
git push

# 2. Go to vercel.com
# 3. Import repository
# 4. Add env variables
# 5. Deploy!
```

---

## File Locations

| What | Where |
|------|-------|
| Pages | `/app/*.tsx`, `/app/groups/*.tsx` |
| API Routes | `/app/api/**/*.ts` |
| Components | `/components/*.tsx` |
| Database Schema | `/prisma/schema.prisma` |
| Styles | `/app/globals.css` |
| Utilities | `/lib/*.ts` |
| Config | `next.config.mjs`, `package.json` |

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Port 3000 in use | `npm run dev -- -p 3001` |
| Database locked | `rm prisma/dev.db && npx prisma db push` |
| Prisma missing | `npx prisma generate` |
| Pusher not working | Check `.env.local` credentials |
| Build fails | `rm -rf node_modules .next && npm install` |

---

## Environment Variables

```env
# Required
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_PUSHER_KEY=your_pusher_key
PUSHER_ID=your_pusher_app_id
PUSHER_SECRET=your_pusher_secret
NEXT_PUBLIC_PUSHER_CLUSTER=mt1
```

---

## Features

✅ Create study groups
✅ Real-time chat
✅ Member tracking
✅ Dark mode
✅ Mobile responsive
✅ Password protected groups
✅ Type-safe database with Prisma
✅ Production ready

---

## Next Steps

1. ✅ Setup complete
2. 📚 Create first group
3. 👥 Invite friends
4. 💬 Start studying together
5. 🚀 Deploy to Vercel

---

## Help

- See **SETUP.md** for detailed guide
- See **README.md** for architecture
- See **PROJECT_SUMMARY.md** for overview
- Check comments in code files
- Review browser console (F12) for errors

---

**Happy studying! 🎓**
