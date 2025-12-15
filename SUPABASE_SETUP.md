# Supabase Setup Guide for Pushpa Vegetables

This guide will help you connect your Pushpa Vegetables application to Supabase for database functionality.

## Prerequisites

1. A Supabase account (sign up at https://supabase.com)
2. A Supabase project created

## Step 1: Create a Supabase Project

1. Go to https://app.supabase.com
2. Click "New Project"
3. Fill in your project details:
   - Name: Pushpa Vegetables (or any name you prefer)
   - Database Password: Create a strong password (save it securely)
   - Region: Choose the closest region to your users
4. Click "Create new project"
5. Wait for the project to be set up (this may take a few minutes)

## Step 2: Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** (gear icon) → **API**
2. You'll find:
   - **Project URL**: Copy this (e.g., `https://xxxxxxxxxxxxx.supabase.co`)
   - **anon/public key**: Copy this (starts with `eyJ...`)

## Step 3: Configure Your Application

1. Open `supabase-config.js` in your project
2. Replace the placeholder values:
   ```javascript
   const SUPABASE_CONFIG = {
       url: 'YOUR_SUPABASE_URL', // Paste your Project URL here
       anonKey: 'YOUR_SUPABASE_ANON_KEY' // Paste your anon key here
   };
   ```

## Step 4: Set Up Database Tables

1. In your Supabase project, go to **SQL Editor** (left sidebar)
2. Click "New query"
3. Open the file `supabase-schema.sql` from your project
4. Copy the entire SQL script
5. Paste it into the Supabase SQL Editor
6. Click "Run" (or press Ctrl+Enter)
7. You should see "Success. No rows returned" - this means the tables were created successfully

## Step 5: Verify Tables Were Created

1. Go to **Table Editor** (left sidebar) in Supabase
2. You should see three tables:
   - `vegetables` - Contains all vegetable products
   - `orders` - Contains all customer orders
   - `carts` - For future cart functionality (optional)

## Step 6: Test Your Connection

1. Open your application in a browser
2. Open the browser's Developer Console (F12)
3. Check for any errors
4. You should see "Supabase client initialized" in the console
5. Try adding a vegetable in the Admin panel to test the connection

## How It Works

### Fallback System
The application uses a **fallback system**:
- **Primary**: Tries to use Supabase for all database operations
- **Fallback**: If Supabase is unavailable or not configured, it falls back to localStorage

This means:
- Your app will work even if Supabase is not configured (uses localStorage)
- Once Supabase is configured, it automatically uses the database
- Data is synced between Supabase and localStorage for reliability

### Data Flow

1. **Vegetables**: Stored in Supabase `vegetables` table
2. **Orders**: Stored in Supabase `orders` table
3. **Cart**: Still uses localStorage (client-side only, can be migrated later)

## Troubleshooting

### Issue: "Supabase library not loaded"
**Solution**: Make sure the Supabase CDN script is loaded before other scripts. Check that `index.html` includes:
```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
```

### Issue: "Error fetching vegetables from Supabase"
**Solution**: 
1. Check your Supabase credentials in `supabase-config.js`
2. Verify tables exist in Supabase Table Editor
3. Check Row Level Security (RLS) policies are set correctly
4. Check browser console for specific error messages

### Issue: "Permission denied" errors
**Solution**: 
1. Go to Supabase → **Authentication** → **Policies**
2. Make sure the policies in `supabase-schema.sql` were created
3. For public access, ensure policies allow SELECT, INSERT, UPDATE, DELETE

### Issue: Data not syncing
**Solution**:
- Check browser console for errors
- Verify Supabase project is active (not paused)
- Check your internet connection
- Verify API keys are correct

## Security Notes

⚠️ **Important**: The current setup allows public access to all tables. For production:

1. **Implement Authentication**: Use Supabase Auth for user authentication
2. **Update RLS Policies**: Create proper Row Level Security policies
3. **Use Service Role Key**: For admin operations, use the service role key (keep it secret!)
4. **Environment Variables**: Don't commit API keys to version control

## Next Steps

1. ✅ Set up Supabase project
2. ✅ Configure credentials
3. ✅ Create database tables
4. 🔄 Test the application
5. 🔄 (Optional) Set up authentication
6. 🔄 (Optional) Migrate cart to Supabase
7. 🔄 (Optional) Set up real-time subscriptions for live updates

## Support

If you encounter issues:
1. Check the Supabase documentation: https://supabase.com/docs
2. Check browser console for error messages
3. Verify all steps were completed correctly

## Files Modified/Created

- ✅ `supabase-config.js` - Configuration file (you need to add your credentials)
- ✅ `supabase-db.js` - Database functions
- ✅ `supabase-schema.sql` - Database schema
- ✅ `app.js` - Updated to use Supabase with fallback
- ✅ HTML files - Updated to include Supabase scripts

