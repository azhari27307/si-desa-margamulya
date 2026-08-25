/**
 * admin/assets/js/edit-pengumuman.js
 * Mengelola edit data pengumuman dari Supabase
 */

document.addEventListener('DOMContentLoaded', () => {

    loadDetailPengumuman();

    const form = document.getElementById('editPengumumanForm');

    if (form) {
        form.addEventListener('submit', updatePengumuman);
    }

});


/**
 * Mengambil ID dari URL
 *
 * Contoh:
 * edit-pengumuman.html?id=5
 */
function getPengumumanId() {

    const params = new URLSearchParams(
        window.location.search
    );

    return params.get('id');

}


/**
 * Mengambil detail pengumuman
 */
async function loadDetailPengumuman() {

    const id = getPengumumanId();

    if (!id) {

        alert(
            'ID pengumuman tidak ditemukan.'
        );

        window.location.href =
            'pengumuman.html';

        return;
    }


    try {

        const { data, error } = await supabaseClient
            .from('pengumuman')
            .select('*')
            .eq('id', id)
            .single();


        if (error) {
            throw error;
        }


        if (!data) {

            alert(
                'Data pengumuman tidak ditemukan.'
            );

            window.location.href =
                'pengumuman.html';

            return;
        }


        // Isi form
        document.getElementById('title').value =
            data.title || '';


        document.getElementById('category').value =
            data.category || '';


        document.getElementById('excerpt').value =
            data.excerpt || '';


        document.getElementById('content').value =
            data.content || '';


        document.getElementById('is_important').checked =
            data.is_important === true;


        document.getElementById('status').value =
            data.status || 'draft';


        // Isi tanggal publikasi
        if (data.published_at) {

            document.getElementById('published_at').value =
                convertToDatetimeLocal(data.published_at);

        }


    } catch (error) {

        console.error(
            'Gagal mengambil detail pengumuman:',
            error
        );


        alert(
            'Gagal mengambil data pengumuman: ' +
            error.message
        );


        window.location.href =
            'pengumuman.html';

    }

}


/**
 * Mengubah format timestamp Supabase
 * menjadi format datetime-local
 *
 * Contoh:
 * 2026-08-21T10:30:00+07:00
 *
 * menjadi:
 * 2026-08-21T10:30
 */
function convertToDatetimeLocal(timestamp) {

    if (!timestamp) {
        return '';
    }


    const date = new Date(timestamp);


    if (isNaN(date.getTime())) {
        return '';
    }


    const year = date.getFullYear();

    const month = String(
        date.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
        date.getDate()
    ).padStart(2, '0');

    const hours = String(
        date.getHours()
    ).padStart(2, '0');

    const minutes = String(
        date.getMinutes()
    ).padStart(2, '0');


    return `${year}-${month}-${day}T${hours}:${minutes}`;

}


/**
 * Update pengumuman
 */
async function updatePengumuman(event) {

    event.preventDefault();


    const id = getPengumumanId();


    if (!id) {

        alert(
            'ID pengumuman tidak ditemukan.'
        );

        return;
    }


    // Ambil tombol
    const button =
        document.getElementById('btnSimpan');


    // Ambil nilai form
    const title =
        document.getElementById('title').value.trim();


    const category =
        document.getElementById('category').value;


    const excerpt =
        document.getElementById('excerpt').value.trim();


    const content =
        document.getElementById('content').value.trim();


    const isImportant =
        document.getElementById('is_important').checked;


    const status =
        document.getElementById('status').value;


    const publishedAt =
        document.getElementById('published_at').value;


    // Validasi
    if (!title) {

        alert(
            'Judul pengumuman wajib diisi.'
        );

        return;
    }


    if (!category) {

        alert(
            'Kategori pengumuman wajib dipilih.'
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


    try {

        // Loading button
        button.disabled = true;

        button.innerHTML = `
            <svg
                class="animate-spin w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
            >
                <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                ></circle>

                <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                ></path>
            </svg>

            Menyimpan...
        `;


        /*
         * Data yang akan diperbarui
         */
        const updateData = {

            title: title,

            category: category,

            excerpt: excerpt,

            content: content,

            is_important: isImportant,

            status: status

        };


        /*
         * Jika tanggal publikasi diisi,
         * masukkan ke database.
         *
         * Jika kosong, gunakan null.
         */
        updateData.published_at =
            publishedAt
                ? new Date(publishedAt).toISOString()
                : null;


        /*
         * Update ke Supabase
         */
        const { data, error } = await supabaseClient
            .from('pengumuman')
            .update(updateData)
            .eq('id', id)
            .select();


        if (error) {
            throw error;
        }


        if (!data || data.length === 0) {

            throw new Error(
                'Data tidak berhasil diperbarui. Periksa RLS Policy UPDATE pada Supabase.'
            );

        }


        alert(
            'Pengumuman berhasil diperbarui.'
        );


        // Kembali ke daftar
        window.location.href =
            'pengumuman.html';


    } catch (error) {

        console.error(
            'Gagal memperbarui pengumuman:',
            error
        );


        alert(
            'Gagal memperbarui pengumuman: ' +
            error.message
        );


        // Kembalikan tombol
        button.disabled = false;

        button.innerHTML = `
            <svg
                class="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                />
            </svg>

            Simpan Perubahan
        `;

    }

}