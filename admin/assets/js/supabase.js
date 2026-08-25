const SUPABASE_URL =
    'https://dmyngwvqxuaswkounqbv.supabase.co';

const SUPABASE_ANON_KEY =
    'sb_publishable_UJ0_AD5z5BrKHvR7TvE6_A_Hmy19xTM';


// =====================================================
// SUPABASE CLIENT
// =====================================================

window.supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );


// =====================================================
// CEK
// =====================================================

console.log(
    'SUPABASE CLIENT BERHASIL DIBUAT'
);

console.log(
    'supabaseClient:',
    window.supabaseClient
);