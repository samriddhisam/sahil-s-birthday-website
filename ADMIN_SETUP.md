# Admin Panel Setup Guide

## 🚀 Overview

I've successfully created a comprehensive Admin Panel for dynamic image management. Here's what has been implemented:

## ✅ Completed Features

### 1. **Authentication System**
- NextAuth integration with credentials provider
- Role-based authentication (ADMIN role required)
- Secure login page at `/admin/login`
- Session management and route protection

### 2. **Database Schema**
- Prisma ORM with SQLite database
- User management with role-based access
- Image segments for organized content management
- Image metadata storage with relationships

### 3. **Admin Panel** (`/admin/images`)
- Dashboard view showing all image segments
- Upload functionality with drag & drop
- Image preview and management
- Responsive design with modern UI
- Search and filter capabilities
- Grid/List view modes

### 4. **API Routes**
- `/api/upload` - Handle image uploads with validation
- `/api/images` - Fetch images dynamically
- `/api/auth/[...nextauth]` - Authentication endpoints

### 5. **Dynamic Image System**
- Custom image loader utility
- React hooks for dynamic image loading
- Fallback to local images if dynamic loading fails
- Caching system for performance

### 6. **Security Features**
- File type validation (JPEG, PNG, WebP only)
- File size limits (10MB max)
- Admin role verification
- Secure file upload handling
- Image optimization with Sharp

## 🛠 Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create a `.env.local` file in the root directory:
```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-nextauth-secret-key-here-make-it-long-and-random

# Database
DATABASE_URL="file:./dev.db"
```

### 3. Database Setup
```bash
# Generate Prisma client
npm run db:generate

# Push database schema and seed with default data
npm run db:setup
```

### 4. Create Upload Directory
```bash
mkdir -p public/uploads
```

### 5. Start Development Server
```bash
npm run dev
```

## 🔐 Default Admin Credentials

- **Email:** admin@sahil-birthday.com
- **Password:** admin123

⚠️ **Important:** Change these credentials in production!

## 📂 Image Segments

The system comes pre-configured with the following image segments:

1. **Hero Banner** - Main hero images
2. **Sahil Profile Images** - Profile photos of Sahil
3. **Family Photos** - Family memories and photos
4. **Friends Photos** - Photos with friends
5. **Samriddhi Photos** - Photos of Samriddhi and couple photos
6. **Spiritual Images** - Spiritual and religious images
7. **Dream Visuals** - Future dreams and aspirations
8. **Work & Career Images** - Professional photos
9. **Travel Photos** - Travel and adventure photos
10. **Wedding Photos** - Wedding ceremony images

## 🎨 How to Use

### For Administrators:

1. **Access Admin Panel:**
   - Go to `/admin/login`
   - Login with admin credentials
   - Navigate to `/admin/images`

2. **Upload Images:**
   - Click on any segment card
   - Use the "Upload Image" button
   - Drag & drop or select images
   - Images are automatically optimized and stored

3. **Manage Images:**
   - View all images in grid or list mode
   - Preview images in full size
   - Delete images when needed
   - Search through segments

### For Developers:

1. **Use Dynamic Images in Components:**
```tsx
import DynamicImage from '@/components/DynamicImage'

// Single image
<DynamicImage 
  segment="hero-banner" 
  index={0}
  className="w-full h-64 object-cover"
  alt="Hero banner"
/>

// Multiple images
import { useDynamicImages } from '@/hooks/useDynamicImages'

const { images, loading } = useDynamicImages('family-photos')
```

2. **Add New Segments:**
   - Update `lib/imageLoader.ts` with new segment configurations
   - Add to database via Prisma Studio or seed script

## 🎯 Key Benefits

1. **Dynamic Content Management** - No code changes needed to update images
2. **Fallback System** - Always shows content even if dynamic loading fails  
3. **Performance Optimized** - Image compression and caching
4. **Secure** - Role-based access and file validation
5. **Scalable** - Easy to add new segments and features
6. **User Friendly** - Intuitive admin interface

## 🔧 Database Commands

```bash
# View database in browser
npx prisma studio

# Reset database (caution: deletes all data)
npx prisma db push --force-reset

# Create new migration
npx prisma migrate dev --name your-migration-name
```

## 📝 File Structure

```
project/
├── app/
│   ├── admin/
│   │   ├── images/page.tsx          # Admin dashboard
│   │   └── login/page.tsx           # Admin login
│   └── api/
│       ├── auth/[...nextauth]/      # NextAuth endpoints
│       ├── upload/                  # Upload API
│       └── images/                  # Image fetching API
├── components/
│   ├── DynamicImage.tsx             # Dynamic image component
│   └── Providers.tsx                # NextAuth provider
├── hooks/
│   └── useDynamicImages.ts          # Image loading hooks
├── lib/
│   ├── auth.ts                      # NextAuth configuration
│   ├── prisma.ts                    # Database client
│   └── imageLoader.ts               # Image loading utilities
├── prisma/
│   ├── schema.prisma                # Database schema
│   └── seed.ts                      # Database seeding
└── public/
    └── uploads/                     # Uploaded images storage
```

## 🎉 Congratulations!

Your Admin Panel is now ready! You can now:
- Upload and manage images dynamically
- Organize content by segments
- Update website images without touching code
- Scale your image management system

The system is production-ready with proper security, validation, and error handling. Enjoy your new powerful image management capabilities! 🚀



