/**
 * =========================================================
 * KONTAK.JS
 * FORM PENGAJUAN / PESAN PUBLIK
 * SI-DESA MARGAMULYA
 * =========================================================
 */

console.log('KONTAK.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM KONTAK SIAP');

    const form = document.getElementById('formPengajuan');
    const btn = document.getElementById('btnKirimPengajuan');

    if (!form) {
        console.error('FORM formPengajuan TIDAK DITEMUKAN');
        return;
    }


    // =====================================================
    // FORM SUBMIT
    // =====================================================

    form.addEventListener('submit', async function (e) {

        e.preventDefault();

        console.log('FORM PENGAJUAN DIKIRIM');


        // =================================================
        // AMBIL DATA
        // =================================================

        const nama =
            document.getElementById('nama')?.value.trim();

        const kontak =
            document.getElementById('kontak')?.value.trim();

        const kategori =
            document.getElementById('kategori')?.value;

        const pesan =
            document.getElementById('pesan')?.value.trim();


        console.log('NAMA:', nama);
        console.log('KONTAK:', kontak);
        console.log('KATEGORI:', kategori);
        console.log('PESAN:', pesan);


        // =================================================
        // VALIDASI
        // =================================================

        if (!nama) {
            alert('Nama lengkap wajib diisi.');
            return;
        }

        if (!kontak) {
            alert('Email atau No. HP wajib diisi.');
            return;
        }

        if (!kategori) {
            alert('Kategori pesan wajib dipilih.');
            return;
        }

        if (!pesan) {
            alert('Pesan wajib diisi.');
            return;
        }


        // =================================================
        // TOMBOL LOADING
        // =================================================

        if (btn) {

            btn.disabled = true;
            btn.innerText = 'Mengirim...';

        }


        try {

            // =================================================
            // CEK SUPABASE CLIENT
            // =================================================

            if (!window.supabaseClient) {

                throw new Error(
                    'Supabase Client belum tersedia.'
                );

            }


            console.log(
                'SUPABASE CLIENT TERSEDIA'
            );


            // =================================================
            // KIRIM DATA KE SUPABASE
            // =================================================

            const { error } =
                await window.supabaseClient
                    .from('pengajuan')
                    .insert([
                        {
                            nama: nama,
                            kontak: kontak,
                            kategori: kategori,
                            pesan: pesan,
                            status: 'baru'
                        }
                    ]);


            // =================================================
            // CEK ERROR
            // =================================================

            if (error) {

                console.error(
                    'SUPABASE ERROR:',
                    error
                );

                throw error;

            }


            // =================================================
            // BERHASIL
            // =================================================

            console.log(
                'PENGAJUAN BERHASIL DISIMPAN'
            );


            alert(
                'Pengajuan berhasil dikirim.\n\n' +
                'Terima kasih telah menghubungi ' +
                'Pemerintah Desa Margamulya.'
            );


            // Bersihkan form

            form.reset();


        } catch (error) {

            console.error(
                'GAGAL MENGIRIM PENGAJUAN:',
                error
            );


            alert(
                'Gagal mengirim pengajuan: ' +
                error.message
            );


        } finally {

            // =================================================
            // KEMBALIKAN TOMBOL
            // =================================================

            if (btn) {

                btn.disabled = false;
                btn.innerText = 'Kirim Pesan';

            }

        }

    });

});