# StudyHub - Collaborative Study Group Platform

A production-ready full-stack web application for creating and managing study groups with real-time chat collaboration.

## Features

- **Group Management**: Create and join study groups with password protection
- **Real-time Chat**: Instant messaging powered by Pusher for live collaboration
- **Member Management**: Track group members with student IDs and join dates
- **Responsive Design**: Mobile-first design that works on all devices
- **Session Management**: Secure cookie-based authentication
- **Database Persistence**: SQLite with Prisma ORM for data management

## Tech Stack

- **Frontend**: React 19, Next.js 16, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: SQLite
- **Real-time**: Pusher for WebSocket-based messaging
- **Authentication**: bcryptjs for password hashing, secure HTTP-only cookies

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── session/route.ts      # Check user session
│   │   │   └── logout/route.ts       # Logout endpoint
│   │   ├── groups/
│   │   │   ├── route.ts              # List all groups
│   │   │   ├── create/route.ts       # Create group
│   │   │   ├── [id]/route.ts         # Get group details
│   │   │   └── join/route.ts         # Join group
│   │   ├── messages/route.ts         # Post messages
│   │   └── pusher/auth/route.ts      # Pusher authentication
│   ├── groups/
│   │   ├── [id]/page.tsx             # Group detail & chat
│   │   └── create/page.tsx           # Create group form
│   ├── layout.tsx                    # Root layout
│   ├── page.tsx                      # Dashboard
│   └── globals.css                   # Global styles
├── components/
│   ├── navbar.tsx                    # Navigation bar
│   ├── group-card.tsx                # Group card component
│   ├── auth-form.tsx                 # Auth modal
│   ├── chat-area.tsx                 # Chat interface
│   └── members-list.tsx              # Members sidebar
├── lib/
│   ├── auth.ts                       # Auth utilities
│   ├── prisma.ts                     # Prisma client
│   └── pusher.ts                     # Pusher utilities
├── prisma/
│   └── schema.prisma                 # Database schema
└── scripts/
    └── setup-db.js                   # DB setup script
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create or update `.env.local`:

```
# Database
DATABASE_URL="file:./dev.db"

# Pusher (get from pusher.com dashboard)
NEXT_PUBLIC_PUSHER_APP_KEY="your_pusher_app_key_here"
PUSHER_APP_ID="your_pusher_app_id_here"
PUSHER_APP_SECRET="your_pusher_app_secret_here"
PUSHER_APP_CLUSTER="your_pusher_cluster_here"
```

### 3. Setup Database

```bash
npx prisma migrate dev
```

Or for initial setup:

```bash
npx prisma db push
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the app.

## Database Schema

### StudyGroup
- `id`: Unique identifier
- `name`: Group name
- `description`: Optional description
- `password`: Hashed password
- `studentCode`: Unique code for sharing
- `maxMembers`: Maximum members (default: 6)
- `createdAt`: Creation timestamp
- `updatedAt`: Last updated timestamp

### GroupMember
- `id`: Unique identifier
- `name`: Member name
- `studentId`: Unique student ID
- `groupId`: Reference to StudyGroup
- `joinedAt`: Join timestamp

### Message
- `id`: Unique identifier
- `content`: Message text
- `authorName`: Sender name
- `groupId`: Reference to StudyGroup
- `createdAt`: Message timestamp

## API Endpoints

### Authentication
- `POST /api/auth/session` - Check current session
- `POST /api/auth/logout` - Logout current user

### Groups
- `GET /api/groups` - List all groups
- `POST /api/groups/create` - Create new group
- `GET /api/groups/[id]` - Get group details
- `POST /api/groups/join` - Join existing group

### Chat
- `POST /api/messages` - Send message
- `POST /api/pusher/auth` - Authenticate Pusher channel

## Key Features Explained

### Session Management
Users are authenticated via HTTP-only cookies with secure session tokens. Sessions expire after 7 days.

### Real-time Chat
Pusher is used for real-time message broadcasting. Each group has its own chat channel.

### Password Security
Group passwords are hashed using bcryptjs with 10 salt rounds. Members enter the password when joining.

### Group Capacity
Groups are capped at 6 members maximum to maintain collaborative size.

### Unique Identifiers
Each group has a unique student code for easy sharing and joining.

## Production Deployment

### Vercel Deployment
The app is optimized for deployment on Vercel:

1. Push to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Database Considerations
For production, consider migrating from SQLite to:
- Neon PostgreSQL
- Supabase
- Amazon RDS

Update `DATABASE_URL` in environment variables accordingly.

## Performance Optimizations

- **Code Splitting**: Components are lazy-loaded
- **Image Optimization**: Next.js automatic image optimization
- **CSS**: Tailwind CSS with purging unused styles
- **Caching**: Pusher handles real-time caching

## Security Best Practices

- Password hashing with bcryptjs
- Secure HTTP-only cookies
- CSRF protection via Next.js
- Input validation on all endpoints
- Protected API routes with session verification

## Common Issues & Solutions

### Messages not updating in real-time?
- Check Pusher credentials in `.env.local`
- Verify `NEXT_PUBLIC_PUSHER_APP_KEY` and cluster are correct
- Check browser console for Pusher errors

### Database errors?
- Run `npx prisma db push` to sync schema
- Check `DATABASE_URL` points to correct SQLite file
- Ensure `prisma/dev.db` has write permissions

### Can't join group?
- Verify password is correct
- Check group hasn't reached 6-member limit
- Ensure group exists (visit dashboard to confirm)

## Development Tips

### View Database
```bash
npx prisma studio
```

### Reset Database
```bash
npx prisma migrate reset
```

### Generate Prisma Types
```bash
npx prisma generate
```

## Future Enhancements

- Direct messaging between members
- File sharing capabilities
- Study session scheduling
- Progress tracking
- Group invitations
- Moderation tools
- Analytics dashboard

## License

MIT - Feel free to use this project for personal and commercial purposes.

## Support

For issues and questions, open an issue on GitHub or check the documentation.
