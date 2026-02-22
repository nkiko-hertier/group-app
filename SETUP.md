# StudyHub - Complete Setup Guide

## Prerequisites

- Node.js 18+ (check with `node --version`)
- npm or pnpm package manager
- A Pusher account (free tier at pusher.com)
- Git (optional)

## Quick Start (5 Minutes)

### 1. Install Dependencies
```bash
npm install
# or: pnpm install
```

### 2. Configure Environment Variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Pusher credentials:
```env
DATABASE_URL="file:./dev.db"
NEXT_PUBLIC_PUSHER_KEY=your_pusher_key
PUSHER_ID=your_pusher_app_id
PUSHER_SECRET=your_pusher_secret
PUSHER_CLUSTER=mt1
```

### 3. Setup Database
```bash
npx prisma generate
npx prisma db push
```

### 4. Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` - the app is ready to use!

---

## Detailed Setup Steps

### Get Pusher Credentials (5 minutes)

1. Go to https://pusher.com and sign up (free tier available)
2. Create a new Channels app
3. Go to "App Settings" → "Keys"
4. Copy these four values:
   - **Key** → `NEXT_PUBLIC_PUSHER_KEY`
   - **App ID** → `PUSHER_ID`
   - **Secret** → `PUSHER_SECRET`
   - **Cluster** → `PUSHER_CLUSTER` (e.g., `mt1`, `us2`, `eu`)

5. Paste into `.env.local`

### Initialize Database

```bash
# Generate Prisma TypeScript types
npx prisma generate

# Create database tables
npx prisma db push

# (Optional) Populate with sample data for testing
node scripts/seed.js

# View/manage database with Prisma Studio
npx prisma studio
```

### Verify Installation

1. Open `http://localhost:3000`
2. Create a test group with password "test123"
3. Open another browser window and join the group
4. Send a message and verify it appears instantly
5. All systems working! ✓

---

## Using the App

### Create Your First Study Group

1. Click the **"Create New Group"** button on the dashboard
2. Fill in the form:
   - **Group Name**: e.g., "Calculus Study Group"
   - **Subject**: e.g., "Mathematics"
   - **Description**: e.g., "Preparing for final exam"
   - **Student Code**: Unique code others will use to join (auto-generated)
   - **Password**: Group password for security
3. Click **"Create Group"**
4. You're automatically added as the first member

### Join an Existing Study Group

1. Click **"Join Existing Group"** on the dashboard
2. Get the **student code** and **password** from the group creator
3. Enter your name, the student code, and password
4. Click **"Join Group"**
5. You're now in the group's chat!

### Chat in Real-Time

1. In a group's detail page, type your message in the input field
2. Press Enter or click Send
3. Messages appear instantly for all members thanks to Pusher
4. See member list on the right side

---

## Project Structure

```
app/
├── api/                              # Backend API routes
│   ├── auth/
│   │   ├── session/route.ts         # Get current user
│   │   └── logout/route.ts          # Clear session
│   ├── groups/
│   │   ├── route.ts                 # List all groups
│   │   ├── create/route.ts          # Create group
│   │   ├── join/route.ts            # Join group
│   │   └── [id]/route.ts            # Get group details
│   ├── messages/route.ts            # Post message
│   └── pusher/auth/route.ts         # Pusher authentication
├── groups/
│   ├── [id]/page.tsx                # Group detail + chat
│   └── create/page.tsx              # Create group form
├── layout.tsx                        # Root layout
├── page.tsx                          # Dashboard/Login
└── globals.css                       # Styles & design tokens

components/
├── auth-form.tsx                    # Join/Create group modal
├── chat-area.tsx                    # Real-time chat interface
├── group-card.tsx                   # Group display card
├── members-list.tsx                 # Active members sidebar
├── navbar.tsx                       # Navigation bar
└── theme-provider.tsx               # Dark mode support

lib/
├── auth.ts                          # Password hashing/validation
├── db.ts                            # Database utilities
├── prisma.ts                        # Prisma client singleton
└── pusher.ts                        # Pusher configuration

prisma/
├── schema.prisma                    # Database schema
└── dev.db                           # SQLite database (created by setup)

scripts/
├── seed.js                          # Populate sample data
└── migrate.js                       # Database migration tool
```

---

## Database Schema

### StudyGroup
Represents a collaborative study space
- `id`: UUID
- `name`: Group name
- `subject`: Study subject
- `description`: Group description
- `studentCode`: Unique join code
- `password`: Hashed password
- `createdAt`: Creation timestamp

### GroupMember
Tracks who joined which group
- `id`: UUID
- `groupId`: Reference to StudyGroup
- `name`: Member name
- `joinedAt`: Join timestamp

### Message
Real-time chat messages
- `id`: UUID
- `groupId`: Reference to StudyGroup
- `memberName`: Sender name
- `content`: Message text
- `createdAt`: Send timestamp

---

## API Reference

### Authentication
```
POST /api/auth/session      → Get current user session
POST /api/auth/logout       → Clear session cookie
```

### Groups
```
GET /api/groups             → List all groups
POST /api/groups/create     → Create new group
GET /api/groups/[id]        → Get group details (members + messages)
POST /api/groups/join       → Join existing group
```

### Messages
```
POST /api/messages          → Post new message to group
POST /api/pusher/auth       → Authenticate Pusher channel access
```

---

## Deployment

### Deploy to Vercel (Recommended)

```bash
# 1. Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# 2. Go to vercel.com
# 3. Click "New Project" and import your GitHub repo
# 4. Add environment variables:
#    PUSHER_ID, PUSHER_SECRET, NEXT_PUBLIC_PUSHER_KEY, NEXT_PUBLIC_PUSHER_CLUSTER
# 5. Click "Deploy"
```

### Deploy to Other Platforms

Supported on any Node.js 18+ hosting:

**Railway / Render / Heroku:**
```bash
# Push to GitHub (or directly to platform)
# Add environment variables
# Platform deploys automatically
```

**Self-hosted (Docker/VPS):**
```bash
# Build
npm run build

# Start production server
npm start

# Or with PM2
pm2 start npm --name studyhub -- start
```

### For Production Database

Replace `DATABASE_URL` in `.env.local`:

```env
# PostgreSQL (recommended for production)
DATABASE_URL="postgresql://user:password@host:5432/studyhub"

# Other options:
# Neon: postgresql://user:password@host/database
# Supabase: postgresql://user:password@host/database
# AWS RDS: postgresql://user:password@host:5432/database
```

Then run:
```bash
npx prisma migrate deploy
```

---

## Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
# App runs on http://localhost:3001
```

### Database Locked Error
```bash
rm prisma/dev.db
npx prisma db push
```

### Prisma Client Not Found
```bash
npx prisma generate
```

### Pusher Not Connecting
- Check `.env.local` has correct credentials
- Verify browser console for errors (F12)
- Chat works without Pusher, just reload to see new messages
- Test Pusher credentials at dashboard.pusher.com

### Build Fails
```bash
# Clear cache
rm -rf node_modules .next
npm install
npm run build
```

### "Cannot find module '@prisma/client'"
```bash
npm install @prisma/client
npx prisma generate
```

---

## Development Tips

### View Database
```bash
npx prisma studio
# Opens GUI at http://localhost:5555
```

### Create Database Snapshot
```bash
npx prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script
```

### Reset Database (Warning: Deletes All Data!)
```bash
npx prisma migrate reset
```

### Debug Mode
Add `console.log("[v0] ...")` in code to debug:
```typescript
console.log("[v0] Message sent:", message);
```

### Check Logs
- **Browser**: F12 → Console tab
- **Terminal**: npm run dev output
- **API**: Check server console for request logs

---

## Performance Optimization

### Production Build
```bash
npm run build
npm start
```

### Database Queries
- Messages cached for 5 minutes (configurable)
- Groups cached for 10 minutes
- Clear cache: `npx prisma db seed`

### Browser Performance
- Images optimized with Next.js Image component
- Code split by page
- Dark mode with CSS variables (no flash)

---

## Security Checklist

- [ ] Passwords hashed with bcryptjs
- [ ] Session cookies are HTTP-only
- [ ] CORS configured for production domain
- [ ] `.env.local` not committed to git
- [ ] Pusher credentials not exposed in client code
- [ ] All API routes validated
- [ ] HTTPS enabled in production
- [ ] Rate limiting configured (optional)

---

## Next Steps

1. **Customize Design**: Edit colors in `app/globals.css`
2. **Add Features**: See README.md for feature ideas
3. **Configure Domain**: Update DNS for custom domain
4. **Setup Monitoring**: Add error tracking with Sentry
5. **Enable Analytics**: Track user activity with analytics
6. **Add Authentication**: Implement user accounts with Auth.js
7. **Setup Backups**: Configure automatic database backups

---

## Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Prisma Docs**: https://www.prisma.io/docs/
- **Pusher Docs**: https://pusher.com/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **shadcn/ui**: https://ui.shadcn.com

---

## Support & Community

- Check `README.md` for architecture details
- Review comments in source code
- Ask in Next.js/Prisma communities
- Open issues on GitHub

**Happy studying! Your StudyHub is ready to go.** 🚀
