# Quick Setup with SQLite (No PostgreSQL needed!)
# Run this file in PowerShell: .\quick-setup.ps1

Write-Host "🚀 Setting up Next.js Blog App with SQLite..." -ForegroundColor Green

# Update Prisma schema to use SQLite
Write-Host "`n📝 Updating Prisma schema for SQLite..." -ForegroundColor Yellow
$schemaContent = @"
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String?   @unique
  emailVerified DateTime?
  image         String?
  accounts      Account[]
  sessions      Session[]
  posts         Post[]
  comments      Comment[]
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

model Post {
  id          String    @id @default(cuid())
  title       String
  content     String
  author      User?     @relation(fields: [authorEmail], references: [email])
  authorEmail String?
  createdAt   DateTime  @default(now())
  comments    Comment[]
}

model Comment {
  id        String   @id @default(cuid())
  text      String
  createdAt DateTime @default(now())

  author      User?   @relation(fields: [authorEmail], references: [email])
  authorEmail String?
  Post        Post?   @relation(fields: [postId], references: [id])
  postId      String?
}
"@

Set-Content -Path ".\prisma\schema.prisma" -Value $schemaContent

# Update prisma.config.ts
Write-Host "📝 Updating Prisma config..." -ForegroundColor Yellow
$configContent = @"
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: "file:./dev.db",
  },
});
"@

Set-Content -Path ".\prisma.config.ts" -Value $configContent

# Update .env
Write-Host "📝 Updating .env file..." -ForegroundColor Yellow
$envContent = @"
# Database - SQLite (no installation needed!)
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="super-secret-key-change-in-production-$(Get-Random)"

# Google OAuth (Optional - leave empty for now)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""
"@

Set-Content -Path ".\.env" -Value $envContent

# Generate Prisma Client
Write-Host "`n⚙️  Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# Push schema to database
Write-Host "`n📦 Creating SQLite database and tables..." -ForegroundColor Yellow
npx prisma db push

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`n🎉 Your blog app is ready to use!" -ForegroundColor Cyan
Write-Host "`nTo start the development server, run:" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor Yellow
Write-Host "`nThen open your browser to:" -ForegroundColor White
Write-Host "  http://localhost:3000" -ForegroundColor Yellow
Write-Host "`n📚 See SETUP_GUIDE.md for more information." -ForegroundColor White
