/**
 * =========================================================
 * DETAIL UMKM PUBLIC
 * SI-DESA MARGAMULYA
 * =========================================================
 */


document.addEventListener('DOMContentLoaded', () => {

    loadDetailUMKM();

});


/**
 * =========================================================
 * AMBIL ID DARI URL
 * =========================================================
 */

function getUMKMIdFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    return params.get('id');

}


/**
 * =========================================================
 * LOAD DETAIL UMKM
 * =========================================================
 */

async function loadDetailUMKM() {

    const loadingState =
        document.getElementById('loadingState');

    const errorState =
        document.getElementById('errorState');

    const detailUMKM =
        document.getElementById('detailUMKM');


    const id =
        getUMKMIdFromURL();


    /*
     * Pastikan ID tersedia.
     */

    if (!id) {

        showError();

        return;

    }


    try {

        /*
         * Ambil data UMKM berdasarkan ID.
         */

        const {
            data,
            error
        } = await supabaseClient
            .from('umkm')
            .select('*')
            .eq('id', id)
            .single();


        if (error) {

            throw error;

        }


        /*
         * Jika data tidak ditemukan.
         */

        if (!data) {

            showError();

            return;

        }


        /*
         * Tampilkan data.
         */

        renderDetailUMKM(data);


        /*
         * Sembunyikan loading.
         */

        if (loadingState) {

            loadingState.classList.add('hidden');

        }


        /*
         * Tampilkan detail.
         */

        if (detailUMKM) {

            detailUMKM.classList.remove('hidden');

        }


    } catch (error) {

        console.error(
            'Gagal mengambil detail UMKM:',
            error
        );


        showError();

    }

}


/**
 * =========================================================
 * RENDER DETAIL
 * =========================================================
 */

function renderDetailUMKM(umkm) {

    /*
     * FOTO
     */

    const image =
        umkm.image_url ||
        'https://placehold.co/800x600?text=UMKM';


    const imageElement =
        document.getElementById('umkmImage');


    if (imageElement) {

        imageElement.src = image;

        imageElement.alt =
            umkm.name || 'UMKM Desa Margamulya';

    }


    /*
     * JUDUL HALAMAN
     */

    document.title =
        `${umkm.name || 'Detail UMKM'} - SI-DESA Margamulya`;


    /*
     * KATEGORI
     */

    const categoryElement =
        document.getElementById('umkmCategory');


    if (categoryElement) {

        categoryElement.textContent =
            umkm.category || 'UMKM Desa';

    }


    /*
     * NAMA
     */

    const nameElement =
        document.getElementById('umkmName');


    if (nameElement) {

        nameElement.textContent =
            umkm.name || '-';

    }


    /*
     * DESKRIPSI
     */

    const descriptionElement =
        document.getElementById('umkmDescription');


    if (descriptionElement) {

        descriptionElement.textContent =
            umkm.description ||
            'Informasi UMKM Desa Margamulya belum tersedia.';

    }


    /*
     * PEMILIK
     */

    const ownerElement =
        document.getElementById('umkmOwner');


    if (ownerElement) {

        ownerElement.textContent =
            umkm.owner_name || '-';

    }


    /*
     * ALAMAT
     */

    const addressElement =
        document.getElementById('umkmAddress');


    if (addressElement) {

        addressElement.textContent =
            umkm.address || '-';

    }


    /*
     * HARGA
     */

    const priceElement =
        document.getElementById('umkmPrice');


    if (priceElement) {

        priceElement.textContent =
            umkm.price_range || '-';

    }


    /*
     * BADGE UMKM UNGGULAN
     */

    const featuredBadge =
        document.getElementById('featuredBadge');


    if (
        umkm.is_featured === true &&
        featuredBadge
    ) {

        featuredBadge.classList.remove(
            'hidden'
        );

    }

}


/**
 * =========================================================
 * TAMPILKAN ERROR
 * =========================================================
 */

function showError() {

    const loadingState =
        document.getElementById('loadingState');

    const errorState =
        document.getElementById('errorState');

    const detailUMKM =
        document.getElementById('detailUMKM');


    if (loadingState) {

        loadingState.classList.add(
            'hidden'
        );

    }


    if (detailUMKM) {

        detailUMKM.classList.add(
            'hidden'
        );

    }


    if (errorState) {

        errorState.classList.remove(
            'hidden'
        );

    }

}