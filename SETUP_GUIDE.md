# Next.js Blog App - Complete Setup Guide

## ✅ What's Been Fixed

1. **Environment Variables** - Updated `.env` with proper configuration
2. **Prisma Schema** - Updated for Prisma 7 compatibility
3. **Authentication** - Added Credentials provider for easy testing
4. **Components** - Fixed all TypeScript errors and type definitions
5. **Routes** - Fixed all navigation links to use `/blog` consistently
6. **Dependencies** - Installed all required packages

## 🚀 Quick Start Options

### Option 1: Using PostgreSQL (Production-Ready)

#### Step 1: Install PostgreSQL
Download and install PostgreSQL from: https://www.postgresql.org/download/windows/

#### Step 2: Create Database
Open pgAdmin or use command line:
```bash
# Using psql command line
psql -U postgres
CREATE DATABASE nextjs_blog;
\q
```

#### Step 3: Update .env
Make sure your `.env` has the correct PostgreSQL connection:
```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/nextjs_blog?schema=public"
```
Replace `yourpassword` with your PostgreSQL password.

#### Step 4: Push Schema to Database
```bash
npx prisma db push
```

### Option 2: Using SQLite (Easiest for Development)

#### Step 1: Update Prisma Schema
Edit `prisma/schema.prisma` and change the datasource:
```prisma
datasource db {
  provider = "sqlite"
}
```

#### Step 2: Update prisma.config.ts
```typescript
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: "file:./dev.db",
  },
});
```

#### Step 3: Update .env
```env
DATABASE_URL="file:./dev.db"
```

#### Step 4: Generate and Push
```bash
npx prisma generate
npx prisma db push
```

## 🏃 Running the Application

### 1. Start Development Server
```bash
npm run dev
```

### 2. Access the Application
Open your browser to: http://localhost:3000

## 📱 How to Use the App

### Creating a Blog Post
1. Go to http://localhost:3000
2. Click "login" in the header
3. Enter any email (e.g., `user@test.com`) and any password
4. You'll be automatically logged in and a user account will be created
5. Fill out the blog post form on the home page
6. Click "Submit" to create your post
7. You'll be redirected to the post detail page

### Viewing All Posts
- Click "Blogs" in the header to see all posts

### Adding Comments
1. Open any blog post
2. Scroll down to the comment section
3. Type your comment and click "Submit Comment"
4. The page will refresh and show your comment

### Logging Out
- Click "Logout" in the header when you're logged in

## 🔧 Useful Prisma Commands

```bash
# View your data in Prisma Studio (Database GUI)
npx prisma studio

# Reset database (WARNING: Deletes all data)
npx prisma db push --force-reset

# Generate Prisma Client after schema changes
npx prisma generate
```

## 📁 Project Structure

```
nextjs-blog-app/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   │   ├── auth/         # NextAuth endpoints
│   │   │   ├── posts/        # Create posts
│   │   │   └── comments/     # Create comments
│   │   ├── blog/             # Blog pages
│   │   │   ├── page.tsx      # List all posts
│   │   │   └── [id]/         # Individual post page
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page (new post form)
│   ├── components/           # React components
│   ├── lib/                  # Utilities
│   │   ├── auth.ts          # NextAuth configuration
│   │   ├── db.ts            # Prisma client
│   │   └── session.ts       # Session utilities
│   └── types/               # TypeScript types
├── .env                      # Environment variables
└── prisma.config.ts         # Prisma configuration
```

## 🐛 Troubleshooting

### Database Connection Error
- Make sure PostgreSQL is running (or use SQLite option)
- Check your DATABASE_URL in .env
- Verify database exists: `psql -U postgres -l`

### Prisma Client Errors
```bash
npx prisma generate
```

### Type Errors
```bash
npm install
npx prisma generate
```

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Or use different port
npm run dev -- -p 3001
```

## 🔐 NextAuth Configuration

The app uses **Credentials Provider** for easy testing. In production:

1. Use a secure authentication method (OAuth, Magic Links, etc.)
2. Hash passwords properly (bcrypt)
3. Set a strong NEXTAUTH_SECRET
4. Use HTTPS

To add Google OAuth:
1. Get credentials from: https://console.cloud.google.com/
2. Add to `.env`:
```env
GOOGLE_CLIENT_ID="your-client-id"
GOOGLE_CLIENT_SECRET="your-client-secret"
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth Documentation](https://next-auth.js.org/)
- [Original Tutorial Video](https://www.youtube.com/watch?v=T3Ic1vT0iO8)

## ✅ Ready to Go!

Your blog app is now fully configured and ready to use! Start the dev server and begin creating posts.
