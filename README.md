# GoMaatha - Crowdfunded Dairy Farm Transparency & Investment Platform

A modern, secure, and mobile-friendly web platform for managing phased contract farming investments in dairy cows. Built with Next.js, TypeScript, Tailwind CSS, and PostgreSQL.

## 🚀 Features

### Public Features (Unauthenticated)
- **Homepage**: Brand story, visual content showcase, and detailed project plan
- **Investment Overview**: Phased investment display with slot availability
- **Transparency**: Live farm cameras and operational visibility

### User Features (Authenticated)
- **Investment Management**: Phased enrollment with locking mechanism
- **Financial Dashboard**: Real-time returns tracking and contract timeline
- **Live Monitoring**: Secure live video streams of farm operations
- **Profile Management**: User details and secure bank account information
- **Contract Access**: Download signed PDF contracts

### Security Features
- JWT-based authentication
- Encrypted sensitive data storage
- HTTPS enforcement
- Secure API endpoints with authentication middleware

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 with React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes with Node.js
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens with bcrypt password hashing
- **UI Components**: Heroicons, Headless UI
- **Styling**: Tailwind CSS with responsive design

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
cd gomaatha-platform
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE gomaatha_db;
```

2. Set up environment variables:
```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local with your database credentials
DATABASE_URL="postgresql://username:password@localhost:5432/gomaatha_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-nextauth-secret-change-this-in-production"
NEXT_PUBLIC_APP_NAME="GoMaatha"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

3. Generate Prisma client and run migrations:
```bash
npx prisma generate
npx prisma db push
```

### 3. Seed Database (Optional)

Create some sample data for testing:

```bash
# Create sample investment phases
npx prisma studio
# Or use the API endpoints to create phases
```

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── phases/        # Investment phases
│   │   ├── investments/   # Investment management
│   │   ├── returns/       # Monthly returns
│   │   ├── profile/       # User profile
│   │   └── bank-details/  # Bank account management
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── invest/            # Investment pages
│   ├── live-farm/         # Live farm view
│   └── profile/           # Profile management
├── components/            # Reusable React components
├── lib/                   # Utility functions
│   ├── prisma.ts         # Database client
│   ├── auth.ts           # Authentication utilities
│   └── middleware.ts     # API middleware
└── types/                # TypeScript type definitions
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Investment Management
- `GET /api/phases` - Get all investment phases
- `POST /api/phases` - Create new investment phase (admin)
- `GET /api/investments` - Get user investments
- `POST /api/investments` - Create new investment

### User Data
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update user profile
- `GET /api/bank-details` - Get bank details
- `POST /api/bank-details` - Add bank details
- `PUT /api/bank-details` - Update bank details
- `GET /api/returns` - Get monthly returns

### Transparency Features
- `GET /api/farm-streams` - Get live farm streams

## 🗄️ Database Schema

### Core Tables
- **users**: User accounts and profile information
- **investment_phases**: Investment phases with slot limits
- **investments**: User investments linked to phases
- **monthly_returns**: Monthly profit calculations and payouts
- **bank_details**: Encrypted bank account information
- **contracts**: Signed contract documents
- **cows**: Cow information and health records
- **farm_streams**: Live video stream configurations

## 🔒 Security Features

1. **Password Security**: bcrypt hashing with salt rounds
2. **JWT Authentication**: Secure token-based authentication
3. **Data Encryption**: Sensitive data encrypted at rest
4. **API Protection**: Middleware-based route protection
5. **Input Validation**: Server-side validation for all inputs

## 📱 Mobile-First Design

The entire platform is built with mobile-first responsive design:
- Touch-friendly interface elements
- Optimized for smartphone screens
- Fast loading and smooth interactions
- Progressive Web App capabilities

## 🚀 Deployment

### Environment Variables for Production

```bash
DATABASE_URL="postgresql://username:password@host:port/database?schema=public"
JWT_SECRET="strong-random-secret-key"
NEXTAUTH_URL="https://yourdomain.com"
NEXTAUTH_SECRET="strong-random-secret"
NEXT_PUBLIC_APP_NAME="GoMaatha"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
```

### Deployment Steps

1. **Database**: Set up PostgreSQL database on your hosting provider
2. **Environment**: Configure production environment variables
3. **Build**: Run `npm run build` to create production build
4. **Deploy**: Deploy to Vercel, Netlify, or your preferred hosting platform

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## 📊 Business Model Integration

The platform supports the contract farming model:
- **2-year investment contracts**
- **Monthly profit sharing**
- **Transparent expense tracking**
- **Live operational monitoring**
- **Secure financial transactions**

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is proprietary software. All rights reserved.

## 🆘 Support

For technical support or questions about the platform, please contact the development team.

---

**GoMaatha** - Revolutionizing dairy investment through transparency and technology.