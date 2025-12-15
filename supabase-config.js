// Supabase Configuration
// Replace these values with your actual Supabase project credentials
// Get them from: https://app.supabase.com/project/_/settings/api

const SUPABASE_CONFIG = {
    url: 'YOUR_SUPABASE_URL', // e.g., 'https://xxxxxxxxxxxxx.supabase.co'
    anonKey: 'YOUR_SUPABASE_ANON_KEY' // Your Supabase anonymous/public key
};

// Initialize Supabase client
let supabaseClient = null;

// Initialize Supabase (call this after loading supabase.js library)
function initSupabase() {
    try {
        if (typeof supabase !== 'undefined' && SUPABASE_CONFIG.url && SUPABASE_CONFIG.url !== 'YOUR_SUPABASE_URL' && SUPABASE_CONFIG.anonKey && SUPABASE_CONFIG.anonKey !== 'YOUR_SUPABASE_ANON_KEY') {
            supabaseClient = supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey);
            console.log('Supabase client initialized');
            return supabaseClient;
        } else {
            console.warn('Supabase not configured or library not loaded. Using localStorage fallback.');
            return null;
        }
    } catch (error) {
        console.error('Error initializing Supabase:', error);
        return null;
    }
}

// Get Supabase client instance
function getSupabaseClient() {
    if (!supabaseClient) {
        return initSupabase();
    }
    return supabaseClient;
}

