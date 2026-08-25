/**
 * admin/assets/js/tambah-agenda.js
 * Menambahkan agenda ke Supabase
 */

console.log('TAMBAH-AGENDA.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM TAMBAH AGENDA SIAP');


    const form =
        document.getElementById('formTambahAgenda');


    if (!form) {

        console.error(
            'Form tambah agenda tidak ditemukan.'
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
                .value
                .trim();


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

            alert(
                'Judul agenda wajib diisi.'
            );

            return;
        }


        if (!category) {

            alert(
                'Kategori agenda wajib dipilih.'
            );

            return;
        }


        if (!date) {

            alert(
                'Tanggal agenda wajib diisi.'
            );

            return;
        }


        if (!time) {

            alert(
                'Waktu agenda wajib diisi.'
            );

            return;
        }


        if (!location) {

            alert(
                'Lokasi agenda wajib diisi.'
            );

            return;
        }


        if (!description) {

            alert(
                'Deskripsi agenda wajib diisi.'
            );

            return;
        }


        try {

            setLoading(
                true,
                'Menyimpan agenda...'
            );


            // ==============================
            // DATA YANG AKAN DISIMPAN
            // ==============================

            const dataAgenda = {

                title: title,

                category: category,

                date: date,

                time: time,

                location: location,

                description: description

            };


            console.log(
                'DATA AGENDA:',
                dataAgenda
            );


            // ==============================
            // INSERT SUPABASE
            // ==============================

            const {
                data,
                error
            } = await supabaseClient

                .from('agenda')

                .insert([
                    dataAgenda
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
                'Agenda berhasil ditambahkan.'
            );


            window.location.href =
                'agenda.html';


        } catch (error) {

            console.error(
                'GAGAL TAMBAH AGENDA:',
                error
            );


            alert(
                'Gagal menambahkan agenda: ' +
                error.message
            );


        } finally {

            setLoading(false);

        }

    });

});


/**
 * Loading button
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
                : 'Simpan Agenda';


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