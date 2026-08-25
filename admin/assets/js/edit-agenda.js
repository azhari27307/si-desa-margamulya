/**
 * admin/assets/js/edit-agenda.js
 * Mengedit data agenda dari Supabase
 */

document.addEventListener('DOMContentLoaded', () => {

    console.log('EDIT-AGENDA.JS BERHASIL DIMUAT');

    const form = document.getElementById('formEditAgenda');

    if (!form) {
        console.error('Form edit agenda tidak ditemukan.');
        return;
    }

    // ==============================
    // AMBIL ID DARI URL
    // ==============================

    const params = new URLSearchParams(window.location.search);

    const id = params.get('id');

    console.log('ID AGENDA:', id);

    if (!id) {

        alert('ID agenda tidak ditemukan.');

        window.location.href = 'agenda.html';

        return;
    }


    // ==============================
    // LOAD DATA AGENDA
    // ==============================

    loadAgenda(id);


    // ==============================
    // SUBMIT FORM
    // ==============================

    form.addEventListener('submit', async (event) => {

        event.preventDefault();

        await updateAgenda(id);

    });

});


/**
 * Mengambil data agenda berdasarkan ID
 */
async function loadAgenda(id) {

    try {

        const {
            data,
            error
        } = await supabaseClient

            .from('agenda')

            .select('*')

            .eq('id', id)

            .single();


        if (error) {

            throw error;

        }


        if (!data) {

            alert('Data agenda tidak ditemukan.');

            window.location.href = 'agenda.html';

            return;

        }


        console.log('DATA AGENDA:', data);


        // ==============================
        // ISI FORM
        // ==============================

        document.getElementById('title').value =
            data.title || '';


        document.getElementById('category').value =
            data.category || '';


        document.getElementById('date').value =
            data.date || '';


        document.getElementById('time').value =
            data.time || '';


        document.getElementById('location').value =
            data.location || '';


        document.getElementById('description').value =
            data.description || '';


    } catch (error) {

        console.error(
            'Gagal mengambil data agenda:',
            error
        );


        alert(
            'Gagal mengambil data agenda: ' +
            error.message
        );


        window.location.href =
            'agenda.html';

    }

}


/**
 * Update agenda
 */
async function updateAgenda(id) {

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


    const date =
        document.getElementById('date')
            .value;


    const time =
        document.getElementById('time')
            .value
            .trim();


    const location =
        document.getElementById('location')
            .value
            .trim();


    const description =
        document.getElementById('description')
            .value
            .trim();


    // ==============================
    // VALIDASI
    // ==============================

    if (!title) {

        alert('Judul agenda wajib diisi.');

        return;

    }


    if (!category) {

        alert('Kategori wajib dipilih.');

        return;

    }


    if (!date) {

        alert('Tanggal agenda wajib diisi.');

        return;

    }


    if (!time) {

        alert('Waktu agenda wajib diisi.');

        return;

    }


    if (!location) {

        alert('Lokasi agenda wajib diisi.');

        return;

    }


    try {

        setLoading(
            true,
            'Menyimpan perubahan...'
        );


        // ==============================
        // DATA UPDATE
        // ==============================

        const dataAgenda = {

            title: title,

            category: category,

            date: date,

            time: time,

            location: location,

            description: description,

            updated_at: new Date().toISOString()

        };


        console.log(
            'DATA UPDATE:',
            dataAgenda
        );


        // ==============================
        // UPDATE SUPABASE
        // ==============================

        const {
            data,
            error
        } = await supabaseClient

            .from('agenda')

            .update(dataAgenda)

            .eq('id', id)

            .select();


        console.log(
            'HASIL UPDATE:',
            data
        );


        console.log(
            'ERROR UPDATE:',
            error
        );


        if (error) {

            throw error;

        }


        // ==============================
        // CEK HASIL
        // ==============================

        if (!data || data.length === 0) {

            alert(
                'Data tidak berubah. Kemungkinan ada masalah izin UPDATE pada Supabase (RLS Policy).'
            );

            return;

        }


        alert(
            'Agenda berhasil diperbarui.'
        );


        // ==============================
        // KEMBALI KE DAFTAR AGENDA
        // ==============================

        window.location.href =
            'agenda.html';


    } catch (error) {

        console.error(
            'Gagal memperbarui agenda:',
            error
        );


        alert(
            'Gagal memperbarui agenda: ' +
            error.message
        );


    } finally {

        setLoading(false);

    }

}


/**
 * Loading
 */
function setLoading(
    isLoading,
    text = 'Menyimpan...'
) {

    const button =
        document.getElementById(
            'btnSimpanAgenda'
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
                : 'Simpan Perubahan';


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