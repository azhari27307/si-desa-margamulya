/**
 * =========================================================
 * EDIT UMKM - SI-DESA MARGAMULYA
 * =========================================================
 */

let umkmId = null;
let dataUMKM = null;


document.addEventListener('DOMContentLoaded', () => {

    /*
     * Ambil ID dari URL
     *
     * Contoh:
     * edit-umkm.html?id=12
     */

    const params =
        new URLSearchParams(window.location.search);

    umkmId =
        params.get('id');


    if (!umkmId) {

        alert('ID UMKM tidak ditemukan.');

        window.location.href =
            'umkm.html';

        return;
    }


    loadDetailUMKM();


    /*
     * Preview foto baru
     */

    const imageInput =
        document.getElementById('image');

    if (imageInput) {

        imageInput.addEventListener(
            'change',
            previewImage
        );

    }


    /*
     * Submit form
     */

    const form =
        document.getElementById('form-edit-umkm');

    if (form) {

        form.addEventListener(
            'submit',
            updateUMKM
        );

    }

});


/**
 * =========================================================
 * AMBIL DATA UMKM
 * =========================================================
 */

async function loadDetailUMKM() {

    const loading =
        document.getElementById('loading-edit');

    const form =
        document.getElementById('form-edit-umkm');


    try {

        const {
            data,
            error
        } = await supabaseClient
            .from('umkm')
            .select('*')
            .eq('id', umkmId)
            .single();


        if (error) {
            throw error;
        }


        if (!data) {

            throw new Error(
                'Data UMKM tidak ditemukan.'
            );

        }


        dataUMKM =
            data;


        /*
         * Isi form
         */

        document.getElementById('name').value =
            data.name || '';

        document.getElementById('category').value =
            data.category || '';

        document.getElementById('owner_name').value =
            data.owner_name || '';

        document.getElementById('phone').value =
            data.phone || '';

        document.getElementById('price_range').value =
            data.price_range || '';

        document.getElementById('address').value =
            data.address || '';

        document.getElementById('description').value =
            data.description || '';


        /*
         * Tampilkan foto lama
         */

        const currentImage =
            document.getElementById('current-image');


        if (data.image_url) {

            currentImage.src =
                data.image_url;

        } else {

            currentImage.src =
                'https://placehold.co/600x400?text=Tidak+Ada+Foto';

        }


        /*
         * Tampilkan form
         */

        loading.classList.add('hidden');

        form.classList.remove('hidden');


    } catch (error) {

        console.error(
            'Gagal memuat data UMKM:',
            error
        );


        loading.innerHTML = `
            <div class="text-red-500">
                Gagal memuat data UMKM.
            </div>

            <a
                href="umkm.html"
                class="inline-block mt-4 px-4 py-2 bg-primary text-white rounded-lg text-sm"
            >
                Kembali ke UMKM
            </a>
        `;

    }

}


/**
 * =========================================================
 * PREVIEW FOTO BARU
 * =========================================================
 */

function previewImage(event) {

    const file =
        event.target.files[0];


    const previewContainer =
        document.getElementById(
            'image-preview-container'
        );


    const preview =
        document.getElementById(
            'image-preview'
        );


    if (!file) {

        previewContainer.classList.add(
            'hidden'
        );

        preview.src = '';

        return;
    }


    /*
     * Validasi format
     */

    const allowedTypes = [
        'image/jpeg',
        'image/png',
        'image/webp'
    ];


    if (!allowedTypes.includes(file.type)) {

        alert(
            'Format foto harus JPG, PNG, atau WEBP.'
        );

        event.target.value = '';

        previewContainer.classList.add(
            'hidden'
        );

        return;
    }


    /*
     * Validasi ukuran
     */

    const maxSize =
        5 * 1024 * 1024;


    if (file.size > maxSize) {

        alert(
            'Ukuran foto maksimal 5 MB.'
        );

        event.target.value = '';

        previewContainer.classList.add(
            'hidden'
        );

        return;
    }


    /*
     * Preview
     */

    const reader =
        new FileReader();


    reader.onload = function (e) {

        preview.src =
            e.target.result;

        previewContainer.classList.remove(
            'hidden'
        );

    };


    reader.readAsDataURL(file);

}


/**
 * =========================================================
 * UPDATE UMKM
 * =========================================================
 */

async function updateUMKM(event) {

    event.preventDefault();


    const button =
        document.getElementById('btn-update');


    /*
     * Ambil data
     */

    const name =
        document.getElementById('name').value.trim();

    const category =
        document.getElementById('category').value.trim();

    const ownerName =
        document.getElementById('owner_name').value.trim();

    const phone =
        document.getElementById('phone').value.trim();

    const priceRange =
        document.getElementById('price_range').value.trim();

    const address =
        document.getElementById('address').value.trim();

    const description =
        document.getElementById('description').value.trim();


    const imageInput =
        document.getElementById('image');


    const newImage =
        imageInput.files[0];


    /*
     * Validasi
     */

    if (
        !name ||
        !category ||
        !ownerName ||
        !phone ||
        !address ||
        !description
    ) {

        alert(
            'Mohon lengkapi data yang wajib diisi.'
        );

        return;
    }


    try {

        button.disabled = true;

        button.innerHTML =
            'Menyimpan...';


        /*
         * ================================================
         * JIKA TIDAK GANTI FOTO
         * ================================================
         */

        if (!newImage) {

            const {
                error
            } = await supabaseClient
                .from('umkm')
                .update({

                    name: name,

                    category: category,

                    owner_name: ownerName,

                    phone: phone,

                    price_range:
                        priceRange || null,

                    address: address,

                    description: description

                })
                .eq('id', umkmId);


            if (error) {
                throw error;
            }


            showSuccess();

            return;
        }


        /*
         * ================================================
         * JIKA GANTI FOTO
         * ================================================
         */

        const extension =
            newImage.name
                .split('.')
                .pop()
                .toLowerCase();


        const safeName =
            name
                .toLowerCase()
                .replace(
                    /[^a-z0-9]+/g,
                    '-'
                )
                .replace(
                    /^-+|-+$/g,
                    ''
                );


        const random =
            crypto.randomUUID();


        const newFilePath =
            `${safeName}-${random}.${extension}`;


        /*
         * Upload foto baru
         */

        const {
            error: uploadError
        } = await supabaseClient
            .storage
            .from('umkm')
            .upload(
                newFilePath,
                newImage,
                {
                    cacheControl: '3600',
                    upsert: false
                }
            );


        if (uploadError) {
            throw uploadError;
        }


        /*
         * Ambil URL foto baru
         */

        const {
            data: publicURLData
        } = supabaseClient
            .storage
            .from('umkm')
            .getPublicUrl(
                newFilePath
            );


        const newImageURL =
            publicURLData.publicUrl;


        /*
         * Update database
         */

        const {
            error: updateError
        } = await supabaseClient
            .from('umkm')
            .update({

                name: name,

                category: category,

                owner_name: ownerName,

                phone: phone,

                price_range:
                    priceRange || null,

                address: address,

                description: description,

                image_url:
                    newImageURL

            })
            .eq('id', umkmId);


        /*
         * Kalau update database gagal,
         * hapus foto baru agar tidak
         * meninggalkan file sampah.
         */

        if (updateError) {

            await supabaseClient
                .storage
                .from('umkm')
                .remove([
                    newFilePath
                ]);

            throw updateError;
        }


        /*
         * Hapus foto lama
         */

        if (
            dataUMKM &&
            dataUMKM.image_url
        ) {

            const oldPath =
                getStoragePathFromURL(
                    dataUMKM.image_url
                );


            if (oldPath) {

                const {
                    error: removeError
                } = await supabaseClient
                    .storage
                    .from('umkm')
                    .remove([
                        oldPath
                    ]);


                if (removeError) {

                    console.warn(
                        'Foto lama gagal dihapus:',
                        removeError
                    );

                }

            }

        }


        showSuccess();


    } catch (error) {

        console.error(
            'Gagal memperbarui UMKM:',
            error
        );


        alert(
            'Gagal memperbarui UMKM: ' +
            (error.message || 'Terjadi kesalahan.')
        );


        button.disabled = false;

        button.innerHTML =
            'Simpan Perubahan';

    }

}


/**
 * =========================================================
 * BERHASIL
 * =========================================================
 */

function showSuccess() {

    if (window.Toast) {

        Toast.show(
            'Data UMKM berhasil diperbarui.',
            'success'
        );

    } else {

        alert(
            'Data UMKM berhasil diperbarui.'
        );

    }


    setTimeout(() => {

        window.location.href =
            'umkm.html';

    }, 700);

}


/**
 * =========================================================
 * AMBIL PATH STORAGE DARI URL
 * =========================================================
 */

function getStoragePathFromURL(url) {

    try {

        const marker =
            '/storage/v1/object/public/umkm/';


        const index =
            url.indexOf(marker);


        if (index === -1) {
            return null;
        }


        return decodeURIComponent(
            url.substring(
                index + marker.length
            )
        );

    } catch (error) {

        console.error(
            'Gagal membaca path storage:',
            error
        );

        return null;

    }

}