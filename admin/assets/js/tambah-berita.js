/**
 * =========================================================
 * TAMBAH BERITA
 * SI-DESA MARGAMULYA
 * =========================================================
 *
 * File ini hanya menangani:
 * - Preview gambar
 * - Upload gambar ke Storage bucket "berita"
 * - Insert data ke tabel "berita"
 *
 * Tidak mengubah sistem:
 * - Login
 * - Sidebar
 * - Pengajuan
 * - Ganti password
 * - Dashboard
 * =========================================================
 */

console.log('TAMBAH-BERITA.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM TAMBAH BERITA SIAP');


    // =====================================================
    // ELEMENT
    // =====================================================

    const form =
        document.getElementById('formTambahBerita');

    const inputGambar =
        document.getElementById('gambar');

    const previewGambar =
        document.getElementById('previewGambar');

    const previewContainer =
        document.getElementById('previewContainer');

    const noImage =
        document.getElementById('noImage');


    console.log('FORM:', form);


    if (!form) {

        console.error(
            'FORM formTambahBerita TIDAK DITEMUKAN'
        );

        return;

    }


    // =====================================================
    // PREVIEW GAMBAR
    // =====================================================

    if (
        inputGambar &&
        previewGambar
    ) {

        inputGambar.addEventListener(
            'change',
            function () {

                const file =
                    this.files?.[0];


                // Tidak ada file
                if (!file) {

                    previewGambar.src = '';

                    previewGambar.classList.add(
                        'hidden'
                    );

                    if (previewContainer) {

                        previewContainer.classList.add(
                            'hidden'
                        );

                    }

                    if (noImage) {

                        noImage.classList.remove(
                            'hidden'
                        );

                    }

                    return;

                }


                // Validasi tipe file
                const allowedTypes = [
                    'image/jpeg',
                    'image/png',
                    'image/webp'
                ];


                if (
                    !allowedTypes.includes(
                        file.type
                    )
                ) {

                    alert(
                        'Format gambar harus JPG, PNG, atau WEBP.'
                    );

                    this.value = '';

                    return;

                }


                // Validasi ukuran
                const maxSize =
                    5 * 1024 * 1024;


                if (
                    file.size > maxSize
                ) {

                    alert(
                        'Ukuran gambar maksimal 5 MB.'
                    );

                    this.value = '';

                    return;

                }


                // Buat preview
                const url =
                    URL.createObjectURL(file);


                previewGambar.src = url;

                previewGambar.classList.remove(
                    'hidden'
                );


                if (previewContainer) {

                    previewContainer.classList.remove(
                        'hidden'
                    );

                }


                if (noImage) {

                    noImage.classList.add(
                        'hidden'
                    );

                }

            }
        );

    }


    // =====================================================
    // SUBMIT FORM
    // =====================================================

    form.addEventListener(
        'submit',
        async function (e) {

            e.preventDefault();

            console.log(
                'TOMBOL SIMPAN BERITA DITEKAN'
            );


            await tambahBerita();

        }
    );

});



/**
 * =========================================================
 * UPLOAD GAMBAR
 * =========================================================
 */

async function uploadGambar(file) {

    if (!file) {

        return null;

    }


    // =====================================================
    // VALIDASI TIPE
    // =====================================================

    const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp'
    ];


    if (
        !allowedTypes.includes(
            file.type
        )
    ) {

        throw new Error(
            'Format gambar harus JPG, PNG, atau WEBP.'
        );

    }


    // =====================================================
    // VALIDASI UKURAN
    // =====================================================

    const maxSize =
        5 * 1024 * 1024;


    if (
        file.size > maxSize
    ) {

        throw new Error(
            'Ukuran gambar maksimal 5 MB.'
        );

    }


    // =====================================================
    // CEK SUPABASE
    // =====================================================

    if (
        !window.supabaseClient
    ) {

        throw new Error(
            'Supabase Client tidak tersedia.'
        );

    }


    // =====================================================
    // NAMA FILE UNIK
    // =====================================================

    const extension =
        file.name
            .split('.')
            .pop()
            .toLowerCase();


    const fileName =
        `${Date.now()}-${crypto.randomUUID()}.${extension}`;


    const filePath =
        `berita/${fileName}`;


    console.log(
        'UPLOAD FILE:',
        filePath
    );


    // =====================================================
    // UPLOAD KE STORAGE
    // =====================================================

    const {
        data,
        error
    } =
        await window.supabaseClient
            .storage
            .from('berita')
            .upload(
                filePath,
                file,
                {
                    cacheControl: '3600',
                    upsert: false
                }
            );


    console.log(
        'HASIL UPLOAD:',
        data
    );


    console.log(
        'ERROR UPLOAD:',
        error
    );


    if (error) {

        throw error;

    }


    // =====================================================
    // PUBLIC URL
    // =====================================================

    const {
        data: publicUrlData
    } =
        window.supabaseClient
            .storage
            .from('berita')
            .getPublicUrl(
                filePath
            );


    const publicUrl =
        publicUrlData?.publicUrl;


    console.log(
        'PUBLIC URL:',
        publicUrl
    );


    if (!publicUrl) {

        throw new Error(
            'URL gambar tidak berhasil dibuat.'
        );

    }


    return publicUrl;

}



/**
 * =========================================================
 * TAMBAH BERITA
 * =========================================================
 */

async function tambahBerita() {

    console.log(
        '============================'
    );

    console.log(
        'MULAI TAMBAH BERITA'
    );

    console.log(
        '============================'
    );


    // =====================================================
    // ELEMENT
    // =====================================================

    const btnSimpan =
        document.getElementById(
            'btnSimpan'
        );


    try {

        // =================================================
        // CEK SUPABASE
        // =================================================

        if (
            !window.supabaseClient
        ) {

            throw new Error(
                'Supabase Client tidak tersedia.'
            );

        }


        console.log(
            'SUPABASE CLIENT TERSEDIA'
        );


        // =================================================
        // CEK SESSION ADMIN
        // =================================================

        const {
            data: sessionData,
            error: sessionError
        } =
            await window.supabaseClient
                .auth
                .getSession();


        if (sessionError) {

            console.error(
                'SESSION ERROR:',
                sessionError
            );

            throw sessionError;

        }


        const session =
            sessionData?.session;


        if (!session) {

            throw new Error(
                'Sesi admin tidak ditemukan. Silakan login kembali.'
            );

        }


        console.log(
            'ADMIN TERDETEKSI:',
            session.user.email
        );


        // =================================================
        // AMBIL DATA FORM
        // =================================================

        const judul =
            document
                .getElementById('judul')
                ?.value
                .trim();


        const slug =
            document
                .getElementById('slug')
                ?.value
                .trim();


        const ringkasan =
            document
                .getElementById('ringkasan')
                ?.value
                .trim();


        const isi =
            document
                .getElementById('isi')
                ?.value
                .trim();


        const kategori =
            document
                .getElementById('kategori')
                ?.value;


        const inputGambar =
            document.getElementById(
                'gambar'
            );


        const fileGambar =
            inputGambar
                ?.files?.[0];


        const penulis =
            document
                .getElementById('penulis')
                ?.value
                .trim();


        console.log(
            'JUDUL:',
            judul
        );

        console.log(
            'SLUG:',
            slug
        );

        console.log(
            'RINGKASAN:',
            ringkasan
        );

        console.log(
            'ISI:',
            isi
        );

        console.log(
            'KATEGORI:',
            kategori
        );

        console.log(
            'FILE GAMBAR:',
            fileGambar
        );

        console.log(
            'PENULIS:',
            penulis
        );


        // =================================================
        // VALIDASI
        // =================================================

        if (!judul) {

            alert(
                'Judul berita wajib diisi.'
            );

            return;

        }


        if (!isi) {

            alert(
                'Isi berita wajib diisi.'
            );

            return;

        }


        if (!kategori) {

            alert(
                'Kategori berita wajib dipilih.'
            );

            return;

        }


        // =================================================
        // TOMBOL SIMPAN
        // =================================================

        if (btnSimpan) {

            btnSimpan.disabled = true;

            btnSimpan.innerText =
                'Menyimpan...';

        }


        // =================================================
        // UPLOAD GAMBAR
        // =================================================

        let imageUrl = null;


        if (fileGambar) {

            console.log(
                'Mulai upload gambar...'
            );


            imageUrl =
                await uploadGambar(
                    fileGambar
                );


            console.log(
                'URL GAMBAR:',
                imageUrl
            );

        }


        // =================================================
        // DATA INSERT
        // =================================================

        const insertData = {

            title:
                judul,

            slug:
                slug || null,

            excerpt:
                ringkasan || null,

            content:
                isi,

            category:
                kategori,

            image_url:
                imageUrl,

            author:
                penulis ||
                'Admin SI-Desa Margamulya'

        };


        console.log(
            'DATA INSERT:',
            insertData
        );


        // =================================================
        // INSERT KE TABEL BERITA
        // =================================================

        const {
            data,
            error
        } =
            await window.supabaseClient
                .from('berita')
                .insert(
                    [insertData]
                )
                .select();


        console.log(
            'HASIL INSERT:',
            data
        );


        console.log(
            'ERROR INSERT:',
            error
        );


        if (error) {

            console.error(
                'DETAIL ERROR INSERT:',
                {
                    message: error.message,
                    details: error.details,
                    hint: error.hint,
                    code: error.code
                }
            );


            throw error;

        }


        if (
            !data ||
            data.length === 0
        ) {

            throw new Error(
                'Berita tidak berhasil ditambahkan.'
            );

        }


        // =================================================
        // BERHASIL
        // =================================================

        console.log(
            'BERITA BERHASIL DITAMBAHKAN:',
            data
        );


        alert(
            'Berita berhasil ditambahkan!'
        );


        window.location.href =
            'berita.html';


    } catch (error) {

        console.error(
            'GAGAL TAMBAH BERITA:',
            error
        );


        console.error(
            'MESSAGE:',
            error?.message
        );


        console.error(
            'DETAIL:',
            error?.details
        );


        console.error(
            'HINT:',
            error?.hint
        );


        console.error(
            'CODE:',
            error?.code
        );


        alert(
            'Gagal menambahkan berita:\n' +
            (
                error?.message ||
                'Terjadi kesalahan.'
            )
        );


        // Kembalikan tombol
        if (btnSimpan) {

            btnSimpan.disabled =
                false;

            btnSimpan.innerText =
                'Simpan Berita';

        }

    }

}