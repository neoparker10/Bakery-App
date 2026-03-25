# Bakery App

A full-stack bakery management application built with Next.js 14, React 18, TypeScript, Prisma ORM, and SQLite database.

## Features

- **Homepage**: Beautiful bakery-themed landing page with featured products
- **Admin Panel**: Complete admin dashboard with:
  - User Management (create, edit, delete users)
  - Traffic Statistics (real-time analytics)
  - Generate Reports (detailed analytics reports)
  - App Settings (configuration management)
  - Backup Settings (database backup/restore)
  - Avatar Upload (profile picture management)
- **Authentication**: Secure login with NextAuth.js
- **Analytics**: Automatic page view tracking and visitor statistics
- **Database**: SQLite with Prisma ORM for easy data management
- **Database Browser**: Built-in Prisma Studio for direct database access

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Authentication**: NextAuth.js (Credentials Provider)
- **Analytics**: Custom middleware + API tracking

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd bakery-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the root directory with:
   ```env
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3600
   ```
   
   Generate a secret key:
   ```bash
   openssl rand -base64 32
   ```

4. **Initialize the database**:
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

5. **Seed initial data** (optional):
   ```bash
   node scripts/check-users.js
   ```

## Running the Application

### Development Mode

Start the development server:
```bash
npm run dev
```

The app will be available at:
- **Main App**: http://localhost:3600
- **Admin Login**: http://localhost:3600/sign-in

### Database Browser (Prisma Studio)

To view and manage your SQLite database:
```bash
npm run studio
```

Access Prisma Studio at: http://localhost:5555

### Production Build

Build for production:
```bash
npm run build
npm start
```

## Default Admin Credentials

After running the user check script, you can log in with:
- **Username**: `admin` or `neo` or `jaggu`
- **Password**: Check the output of `node scripts/check-users.js`

Or create a new admin user through the "Add New User" button in the admin panel.

## Project Structure

```
bakery-app/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin panel pages
│   ├── api/               # API routes
│   ├── page.tsx          # Homepage
│   └── sign-in/          # Login page
├── prisma/               # Database schema
│   ├── schema.prisma    # Prisma schema
│   └── dev.db           # SQLite database
├── scripts/              # Utility scripts
├── public/              # Static assets
├── auth.config.ts       # NextAuth configuration
├── middleware.ts        # Analytics tracking middleware
└── package.json
```

## Key Features Explained

### Traffic Analytics
- Automatic page view tracking via middleware
- Real-time visitor statistics
- Daily, weekly, and monthly reports
- Top pages analysis

### User Management
- Create new admin users
- View all users in a table
- Role-based access (admin/user)

### Backup System
- Create database backups
- Download backup files
- Restore from backups
- Automatic backup scheduling

## Troubleshooting

### "Internal Server Error"
- Clear Next.js cache: `rm -rf .next` (or delete `.next` folder on Windows)
- Restart the development server

### Database Issues
- Reset database: `npx prisma migrate reset`
- Check database: `npm run studio`

### Port Already in Use
- The app runs on port 3600
- Prisma Studio runs on port 5555
- Change ports in `package.json` if needed

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run studio` - Open Prisma Studio (database browser)
- `npm run lint` - Run ESLint

## License

MIT License - feel free to use for your own bakery or as a learning project!

## Support

For issues or questions, please check:
1. Browser console (F12) for errors
2. Server terminal for backend logs
3. Prisma Studio for database inspection
