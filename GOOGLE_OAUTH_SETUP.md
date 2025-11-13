# Google OAuth Setup Guide

## Quick Setup Steps

### 1. Enable Google Provider in Supabase

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project
3. Navigate to **Authentication** → **Providers**
4. Find **Google** in the list
5. Toggle it to **Enabled**

### 2. Create Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. **Create a new project** (or select existing):
   - Click the project dropdown at the top
   - Click "New Project"
   - Enter a project name (e.g., "Global Secure Chat")
   - Click "Create"

3. **Enable Google+ API**:
   - Go to **APIs & Services** → **Library**
   - Search for "Google+ API"
   - Click on it and press "Enable"

4. **Create OAuth 2.0 Credentials**:
   - Go to **APIs & Services** → **Credentials**
   - Click **+ CREATE CREDENTIALS** → **OAuth client ID**
   - If prompted, configure the OAuth consent screen first:
     - Choose "External" (unless you have a Google Workspace)
     - Fill in the required fields:
       - App name: "Global Secure Chat"
       - User support email: Your email
       - Developer contact: Your email
     - Click "Save and Continue" through the scopes (default is fine)
     - Add test users if needed
     - Click "Save and Continue" to finish
   
   - Back in Credentials, select **Web application**
   - Name it (e.g., "Supabase OAuth")
   - **Authorized redirect URIs**: Add this exact URL:
     ```
     https://xuyjhlfquuyfpttabgwf.supabase.co/auth/v1/callback
     ```
   - Click **Create**
   - **Copy the Client ID and Client Secret** (you'll need these!)

### 3. Add Credentials to Supabase

1. Go back to Supabase Dashboard → **Authentication** → **Providers** → **Google**
2. Paste your **Client ID** (from Google Cloud Console)
3. Paste your **Client Secret** (from Google Cloud Console)
4. Click **Save**

### 4. Test It

1. Restart your development server if it's running
2. Go to the login page
3. Click "Continue with Google"
4. You should be redirected to Google's sign-in page

## Troubleshooting

### Error: "Unsupported provider: provider is not enabled"
- **Solution**: Make sure you've toggled Google to "Enabled" in Supabase Dashboard → Authentication → Providers

### Error: "redirect_uri_mismatch"
- **Solution**: Double-check that the redirect URI in Google Cloud Console exactly matches:
  ```
  https://xuyjhlfquuyfpttabgwf.supabase.co/auth/v1/callback
  ```
  - No trailing slashes
  - Must be HTTPS (not HTTP)
  - Must match exactly

### OAuth consent screen issues
- If you see warnings about unverified app, you can add test users in Google Cloud Console → OAuth consent screen
- For production, you'll need to verify your app with Google

### Still not working?
1. Check browser console for detailed error messages
2. Verify your Supabase project URL is correct
3. Make sure you saved the credentials in Supabase after entering them
4. Try clearing browser cache and cookies

