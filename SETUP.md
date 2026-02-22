# Quick Start Guide - StudyHub

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Setup Database
```bash
npx prisma db push
```

### Step 3: Configure Pusher (Optional for Real-time Chat)

1. Go to [pusher.com](https://pusher.com) and create a free account
2. Create a new app/channel
3. Copy your credentials:
   - App Key
   - App ID
   - App Secret
   - Cluster

4. Add to `.env.local`:
```
NEXT_PUBLIC_PUSHER_APP_KEY=your_key_here
PUSHER_APP_ID=your_id_here
PUSHER_APP_SECRET=your_secret_here
PUSHER_APP_CLUSTER=your_cluster_here
```

### Step 4: Run Development Server
```bash
npm run dev
```

Visit `http://localhost:3000`

## Using the App

### Create Your First Group
1. Click "Create a Group" or "Create Group" button
2. Enter group name, your name, password
3. Click "Create"

### Join an Existing Group
1. Click "Join a Group"
2. Enter group code (from group card), your name, and password
3. Click "Join"

### Chat in Real-time
- Go to group detail page
- Type message and press Send
- Messages appear instantly for all members

## Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Database locked error?
```bash
rm prisma/dev.db
npx prisma db push
```

### Pusher not working?
- Chat still works without Pusher, just reload page to see new messages
- Check `.env.local` has correct credentials
- Verify browser console for errors

## Production Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect GitHub repository
4. Add environment variables
5. Deploy!

### For Production Database
Replace `DATABASE_URL` with:
- **Neon**: `postgresql://user:password@host/database`
- **Supabase**: PostgreSQL connection string
- **AWS RDS**: MySQL/PostgreSQL connection string

Then run: `npx prisma migrate deploy`

## Next Steps

- Customize colors and branding in `app/globals.css`
- Add more features (see README.md for ideas)
- Configure proper domain name
- Set up monitoring and analytics

## Need Help?

- Check `README.md` for detailed documentation
- Review API endpoints in `app/api/` folder
- Check Prisma schema in `prisma/schema.prisma`
- View component structure in `components/` folder

Happy studying! 📚
