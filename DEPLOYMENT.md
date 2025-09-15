# DiabCar - Vercel Deployment Guide

This guide will help you deploy the DiabCar application to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub Repository**: Your code should be pushed to GitHub
3. **Database**: PostgreSQL database (we recommend Neon, Supabase, or Railway)

## Deployment Steps

### 1. Prepare Your Database

The application uses PostgreSQL. You can use:
- **Neon** (recommended): [neon.tech](https://neon.tech)
- **Supabase**: [supabase.com](https://supabase.com)
- **Railway**: [railway.app](https://railway.app)

### 2. Deploy to Vercel

1. **Connect GitHub Repository**:
   - Go to [vercel.com/dashboard](https://vercel.com/dashboard)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure Build Settings**:
   - **Framework Preset**: Other
   - **Root Directory**: Leave empty (uses root)
   - **Build Command**: `cd frontend && npm run build`
   - **Output Directory**: `frontend/build`
   - **Install Command**: `npm install`

3. **Set Environment Variables**:
   In your Vercel project settings, add these environment variables:

   ```
   NODE_ENV=production
   
   # Database (PostgreSQL)
   DB_HOST=your_postgres_host
   DB_PORT=5432
   DB_NAME=your_database_name
   DB_USER=your_database_user
   DB_PASSWORD=your_database_password
   DB_SSL=true
   
   # JWT Secret
   JWT_SECRET=your_secure_jwt_secret_here
   
   # Frontend URL (will be your Vercel domain)
   FRONTEND_URL=https://your-app-name.vercel.app
   
   # Google OAuth (if using)
   REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
   
   # Email Configuration
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

4. **Deploy**:
   - Click "Deploy"
   - Wait for the build to complete

### 3. Database Setup

After deployment, you need to run database migrations:

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Run Database Migrations**:
   ```bash
   # Link your local project to Vercel
   vercel link
   
   # Run migrations
   vercel env pull .env.local
   cd backend
   npx sequelize-cli db:migrate --env production
   npx sequelize-cli db:seed:all --env production
   ```

### 4. Custom Domain (Optional)

To use a custom domain:
1. Go to your Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS settings as instructed

## File Structure for Vercel

```
project-root/
├── vercel.json          # Vercel configuration
├── frontend/            # React application
│   ├── package.json
│   ├── public/
│   └── src/
├── backend/             # Node.js API
│   ├── server.js        # Main server file
│   ├── package.json
│   └── ...
└── DEPLOYMENT.md        # This file
```

## Important Notes

1. **Environment Variables**: Make sure all required environment variables are set in Vercel
2. **Database Connection**: Ensure your database allows connections from Vercel's IP ranges
3. **File Uploads**: Vercel has limitations on file uploads. Consider using cloud storage (AWS S3, Cloudinary) for production
4. **CORS**: The backend is configured to allow requests from Vercel domains

## Troubleshooting

### Build Errors
- Check the build logs in Vercel dashboard
- Ensure all dependencies are listed in package.json
- Verify environment variables are set correctly

### API Errors
- Check function logs in Vercel dashboard
- Verify database connection strings
- Ensure CORS is properly configured

### Database Issues
- Verify database credentials
- Check if database allows external connections
- Run migrations manually if needed

## Support

If you encounter issues:
1. Check Vercel documentation: [vercel.com/docs](https://vercel.com/docs)
2. Review build and function logs
3. Test API endpoints directly

## Production Checklist

- [ ] Database is set up and accessible
- [ ] All environment variables are configured
- [ ] Database migrations have been run
- [ ] API endpoints are working
- [ ] Frontend can communicate with backend
- [ ] File uploads are working (or cloud storage is configured)
- [ ] Google OAuth is configured (if used)
- [ ] Email notifications are working (if used)
- [ ] Custom domain is set up (if desired)