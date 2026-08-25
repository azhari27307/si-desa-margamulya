/**
 * admin/assets/js/tambah-pengumuman.js
 * Menambahkan pengumuman ke Supabase
 */

console.log('TAMBAH-PENGUMUMAN.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM TAMBAH PENGUMUMAN SIAP');


    const form =
        document.getElementById('formTambahPengumuman');


    if (!form) {

        console.error(
            'Form tambah pengumuman tidak ditemukan.'
        );

        return;

    }


    form.addEventListener('submit', async (event) => {

        event.preventDefault();


        // ==============================
        // AMBIL DATA FORM
        // ==============================

        const title =
            document.getElementById('title')
                .value
                .trim();


        const category =
            document.getElementById('category')
                .value;


        const excerpt =
            document.getElementById('excerpt')
                .value
                .trim();


        const content =
            document.getElementById('content')
                .value
                .trim();


        const isImportant =
            document.getElementById('isImportant')
                .checked;


        const status =
            document.getElementById('status')
                .value;


        const publishedAtInput =
            document.getElementById('publishedAt')
                .value;


        // ==============================
        // VALIDASI
        // ==============================

        if (!title) {

            alert(
                'Judul pengumuman wajib diisi.'
            );

            return;

        }


        if (!category) {

            alert(
                'Kategori wajib dipilih.'
            );

            return;

        }


        if (!excerpt) {

            alert(
                'Ringkasan pengumuman wajib diisi.'
            );

            return;

        }


        if (!content) {

            alert(
                'Isi pengumuman wajib diisi.'
            );

            return;

        }


        if (!status) {

            alert(
                'Status pengumuman wajib dipilih.'
            );

            return;

        }


        try {

            setLoading(
                true,
                'Menyimpan pengumuman...'
            );


            // ==============================
            // BUAT SLUG OTOMATIS
            // ==============================

            const slug =
                buatSlug(title);


            console.log(
                'SLUG:',
                slug
            );


            // ==============================
            // TENTUKAN TANGGAL
            // ==============================

            let publishedAt = null;


            if (status === 'published') {

                if (publishedAtInput) {

                    publishedAt =
                        new Date(
                            publishedAtInput
                        ).toISOString();

                } else {

                    publishedAt =
                        new Date().toISOString();

                }

            }


            // ==============================
            // DATA YANG AKAN DISIMPAN
            // ==============================

            const dataPengumuman = {

                title: title,
            
                slug: slug,
            
                category: category,
            
                excerpt: excerpt,
            
                content: content,
            
                is_important: isImportant,
            
                status: status,
            
                notification_sent: false,
            
                published_at: publishedAt
            
            };


            console.log(
                'DATA PENGUMUMAN:',
                dataPengumuman
            );


            // ==============================
            // INSERT SUPABASE
            // ==============================

            const {
                data,
                error
            } = await supabaseClient

                .from('pengumuman')

                .insert([
                    dataPengumuman
                ])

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

                throw error;

            }


            // ==============================
            // BERHASIL
            // ==============================

            alert(
                'Pengumuman berhasil ditambahkan.'
            );


            window.location.href =
                'pengumuman.html';


        } catch (error) {

            console.error(
                'GAGAL TAMBAH PENGUMUMAN:',
                error
            );


            alert(
                'Gagal menambahkan pengumuman: ' +
                error.message
            );


        } finally {

            setLoading(false);

        }

    });

});


/**
 * Membuat slug dari judul
 *
 * Contoh:
 *
 * "Jadwal Pelayanan Desa"
 *
 * menjadi:
 *
 * "jadwal-pelayanan-desa"
 */
function buatSlug(text) {

    return text

        .toLowerCase()

        .trim()

        .replace(
            /[^\w\s-]/g,
            ''
        )

        .replace(
            /[\s_-]+/g,
            '-'
        )

        .replace(
            /^-+|-+$/g,
            ''
        );

}


/**
 * Loading button
 */
function setLoading(
    isLoading,
    text = 'Menyimpan...'
) {

    const button =
        document.getElementById(
            'btnSimpanPengumuman'
        );


    const status =
        document.getElementById(
            'saveStatus'
        );


    const statusText =
        document.getElementById(
            'saveStatusText'
        );


    if (button) {

        button.disabled =
            isLoading;


        button.textContent =
            isLoading
                ? text
                : 'Simpan Pengumuman';


        button.classList.toggle(
            'opacity-60',
            isLoading
        );


        button.classList.toggle(
            'cursor-not-allowed',
            isLoading
        );

    }


    if (status) {

        status.classList.toggle(
            'hidden',
            !isLoading
        );

    }


    if (statusText && isLoading) {

        statusText.textContent =
            text;

    }

}