/**
 * =========================================================
 * SUPABASE CONFIGURATION
 * SI-DESA MARGAMULYA - PUBLIC
 * =========================================================
 */

const SUPABASE_URL =
    'https://dmyngwvqxuaswkounqbv.supabase.co';

const SUPABASE_ANON_KEY =
    'sb_publishable_UJ0_AD5z5BrKHvR7TvE6_A_Hmy19xTM';


/**
 * =========================================================
 * SUPABASE CLIENT
 * =========================================================
 */

if (!window.supabase) {

    console.error(
        'Library Supabase belum dimuat.'
    );

} else {

    window.supabaseClient =
        window.supabase.createClient(
            SUPABASE_URL,
            SUPABASE_ANON_KEY
        );

    console.log(
        'Supabase Client berhasil dibuat.'
    );

}