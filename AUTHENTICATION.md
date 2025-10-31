# Financier Web App - Authentication System

This Next.js application implements a complete authentication system using NextAuth.js and follows the latest Next.js App Router architecture guidelines.

## Features

- **NextAuth.js Integration**: Complete authentication setup with credentials provider
- **Form Validation**: Using React Hook Form with Zod schema validation
- **Protected Routes**: Middleware-based route protection
- **TypeScript Support**: Full type safety throughout the authentication flow
- **Modern UI**: Clean, responsive design using Tailwind CSS and shared components

## Project Structure

Following the [Next.js App Router structure](https://nextjs.org/docs/app/getting-started/project-structure), the authentication system is organized as:

```
src/
├── app/
│   ├── (auth)/                 # Route group for auth pages
│   │   ├── login/page.tsx      # Login page
│   │   └── signup/page.tsx    # Signup page
│   ├── api/auth/               # NextAuth.js API routes
│   │   ├── [...nextauth]/route.ts
│   │   └── signup/route.ts
│   ├── dashboard/page.tsx      # Protected dashboard
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page
│   └── providers.tsx           # Session provider wrapper
├── lib/
│   └── auth.ts                 # Authentication hooks and utilities
└── middleware.ts               # Route protection middleware
```

## Authentication Flow

1. **Sign Up**: Users can create accounts via `/auth/signup`
2. **Sign In**: Users authenticate via `/auth/login`
3. **Protected Routes**: Dashboard and other protected pages require authentication
4. **Session Management**: Automatic session handling with NextAuth.js

## Key Components

### Authentication Hooks (`lib/auth.ts`)
- `useAuth()`: Get current user and authentication state
- `useRequireAuth()`: Redirect to login if not authenticated

### Protected Routes
- Dashboard: `/dashboard` (requires authentication)
- Middleware automatically redirects unauthenticated users

### Form Components
- Login form with email/password validation
- Signup form with password confirmation
- Real-time validation using Zod schemas

## Environment Setup

Create a `.env.local` file with:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Demo Credentials

For testing, use:
- Email: `demo@financier.com`
- Password: `password`

## Integration with Django Backend

The authentication system is designed to integrate with your Django backend:

1. **API Routes**: Ready to connect to Django REST API
2. **User Management**: Signup API route prepared for Django integration
3. **Session Handling**: Compatible with Django's session management

## Next Steps

1. Install dependencies: `npm install`
2. Set up environment variables
3. Connect to Django backend API
4. Implement user profile management
5. Add password reset functionality
6. Integrate with Django's user model

## Security Features

- Password hashing with bcryptjs
- CSRF protection via NextAuth.js
- Input validation and sanitization
- Secure session management
- Route-based access control

