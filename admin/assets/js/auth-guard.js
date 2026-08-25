/**
 * SI-DESA Admin - Authentication Guard
 * Mencegah halaman admin dibuka tanpa session Supabase.
 */

async function checkAdminSession() {

    try {

        const {
            data: { session },
            error
        } = await supabaseClient.auth.getSession();

        if (error) {
            console.error('Gagal memeriksa session:', error);
            window.location.href = 'login.html';
            return;
        }

        // Tidak ada session → kembali ke login
        if (!session) {
            window.location.href = 'login.html';
            return;
        }

        console.log('Session admin aktif:', session.user.email);

    } catch (error) {

        console.error('Terjadi kesalahan saat memeriksa session:', error);
        window.location.href = 'login.html';

    }
}

checkAdminSession();