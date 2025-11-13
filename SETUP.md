# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- A Supabase account and project

## Installation Steps

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Supabase Database

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Navigate to **SQL Editor**
4. Copy and paste the contents of `supabase/migrations/001_initial_schema.sql`
5. Click **Run** to execute the migration

This will create:
- `profiles` table for user profiles
- `messages` table for chat messages
- Row Level Security (RLS) policies
- Automatic profile creation trigger

### 3. Configure Environment Variables

The `.env` file is already configured with your Supabase credentials. If you need to update them:

```env
VITE_SUPABASE_URL=https://xuyjhlfquuyfpttabgwf.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
VITE_APP_URL=http://localhost:8080
```

### 4. Enable Google OAuth (Optional but Recommended)

1. In Supabase Dashboard, go to **Authentication** → **Providers**
2. Find **Google** in the list and click to enable it
3. You'll need to create OAuth credentials:
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google+ API
   - Go to **Credentials** → **Create Credentials** → **OAuth client ID**
   - Choose **Web application**
   - Add authorized redirect URI: `https://xuyjhlfquuyfpttabgwf.supabase.co/auth/v1/callback`
   - Copy the **Client ID** and **Client Secret**
4. Paste the credentials into Supabase Google provider settings
5. Save the changes

### 5. Enable Realtime (Important!)

1. In Supabase Dashboard, go to **Database** → **Replication**
2. Enable replication for the `messages` table
3. This allows real-time message updates

### 6. Start Development Server

```bash
npm run dev
```

The application will be available at http://localhost:8080

## Features

- **Authentication**: Sign up and login with email/password or Google OAuth
- **Encryption**: Messages are encrypted with AES-256 before sending
- **Real-time**: Messages appear instantly using Supabase Realtime
- **Online Users**: See who's currently online
- **Secure**: All encryption happens client-side

## Troubleshooting

### Messages not appearing in real-time
- Ensure Realtime is enabled for the `messages` table in Supabase Dashboard
- Check browser console for errors

### Authentication errors
- Verify your Supabase credentials in `.env`
- Check that email confirmation is disabled in Supabase Auth settings (for development)

### Encryption errors
- Clear browser localStorage and try again
- Check that crypto libraries are properly installed

