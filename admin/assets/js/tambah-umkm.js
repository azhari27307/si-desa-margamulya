/**
 * =========================================================
 * TAMBAH UMKM - SI-DESA MARGAMULYA
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    const form =
        document.getElementById('form-tambah-umkm');

    const imageInput =
        document.getElementById('image');

    const previewContainer =
        document.getElementById('image-preview-container');

    const preview =
        document.getElementById('image-preview');


    /*
     * =====================================================
     * PREVIEW FOTO
     * =====================================================
     */

    imageInput.addEventListener('change', () => {

        const file =
            imageInput.files[0];

        if (!file) {

            previewContainer.classList.add('hidden');

            preview.src = '';

            return;
        }


        /*
         * Validasi tipe file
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

            imageInput.value = '';

            previewContainer.classList.add('hidden');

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

            imageInput.value = '';

            previewContainer.classList.add('hidden');

            return;
        }


        /*
         * Tampilkan preview
         */

        const reader =
            new FileReader();

        reader.onload = function (event) {

            preview.src =
                event.target.result;

            previewContainer.classList.remove(
                'hidden'
            );

        };

        reader.readAsDataURL(file);

    });


    /*
     * =====================================================
     * SUBMIT FORM
     * =====================================================
     */

    form.addEventListener('submit', async (event) => {

        event.preventDefault();


        const button =
            document.getElementById('btn-simpan');


        /*
         * Ambil data form
         */

        const name =
            document.getElementById('name').value.trim();

        const category =
            document.getElementById('category').value.trim();

        const description =
            document.getElementById('description').value.trim();

        const ownerName =
            document.getElementById('owner_name').value.trim();

        const address =
            document.getElementById('address').value.trim();

        const phone =
            document.getElementById('phone').value.trim();

        const priceRange =
            document.getElementById('price_range').value.trim();

        const imageFile =
            document.getElementById('image').files[0];


        /*
         * Validasi
         */

        if (
            !name ||
            !category ||
            !description ||
            !ownerName ||
            !address ||
            !phone ||
            !imageFile
        ) {

            alert(
                'Mohon lengkapi seluruh data wajib.'
            );

            return;
        }


        try {

            button.disabled = true;

            button.innerHTML =
                'Menyimpan...';


            /*
             * =================================================
             * 1. BUAT NAMA FILE UNIK
             * =================================================
             */

            const extension =
                imageFile.name
                    .split('.')
                    .pop()
                    .toLowerCase();


            const safeName =
                name
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/^-+|-+$/g, '');


            const random =
                crypto.randomUUID();


            const filePath =
                `${safeName}-${random}.${extension}`;


            /*
             * =================================================
             * 2. UPLOAD FOTO KE STORAGE
             * =================================================
             */

            const {
                error: uploadError
            } = await supabaseClient
                .storage
                .from('umkm')
                .upload(
                    filePath,
                    imageFile,
                    {
                        cacheControl: '3600',
                        upsert: false
                    }
                );


            if (uploadError) {

                throw uploadError;

            }


            /*
             * =================================================
             * 3. AMBIL PUBLIC URL
             * =================================================
             */

            const {
                data: publicURLData
            } = supabaseClient
                .storage
                .from('umkm')
                .getPublicUrl(filePath);


            const imageUrl =
                publicURLData.publicUrl;


            /*
             * =================================================
             * 4. SIMPAN DATA KE DATABASE
             * =================================================
             */

            const {
                error: insertError
            } = await supabaseClient
                .from('umkm')
                .insert({

                    name: name,

                    category: category,

                    description: description,

                    owner_name: ownerName,

                    address: address,

                    phone: phone,

                    price_range:
                        priceRange || null,

                    image_url: imageUrl

                });


            /*
             * Jika database gagal,
             * hapus foto yang sudah terlanjur
             * di-upload.
             */

            if (insertError) {

                await supabaseClient
                    .storage
                    .from('umkm')
                    .remove([
                        filePath
                    ]);

                throw insertError;

            }


            /*
             * =================================================
             * 5. BERHASIL
             * =================================================
             */

            alert(
                'UMKM berhasil ditambahkan.'
            );


            window.location.href =
                'umkm.html';


        } catch (error) {

            console.error(
                'Gagal menambahkan UMKM:',
                error
            );


            alert(
                'Gagal menambahkan UMKM: ' +
                (error.message || 'Terjadi kesalahan.')
            );


            button.disabled = false;

            button.innerHTML =
                'Simpan UMKM';

        }

    });

});