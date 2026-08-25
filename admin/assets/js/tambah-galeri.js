/**
 * admin/assets/js/tambah-galeri.js
 * Upload foto galeri ke Supabase Storage
 * dan menyimpan datanya ke tabel galeri
 */

console.log('TAMBAH-GALERI.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM TAMBAH GALERI SIAP');

    const form = document.getElementById('formTambahGaleri');
    const imageInput = document.getElementById('image');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');

    if (!form) {
        console.error('Form tambah galeri tidak ditemukan.');
        return;
    }


    // ============================
    // PREVIEW FOTO
    // ============================

    if (imageInput) {

        imageInput.addEventListener('change', () => {

            const file = imageInput.files[0];

            if (!file) {
                previewContainer.classList.add('hidden');
                previewImage.src = '';
                return;
            }

            // Validasi tipe
            if (!file.type.startsWith('image/')) {

                alert('File yang dipilih harus berupa gambar.');

                imageInput.value = '';

                previewContainer.classList.add('hidden');

                return;
            }


            // Validasi ukuran
            const maxSize = 5 * 1024 * 1024;

            if (file.size > maxSize) {

                alert('Ukuran foto maksimal 5 MB.');

                imageInput.value = '';

                previewContainer.classList.add('hidden');

                return;
            }


            // Preview
            const objectURL = URL.createObjectURL(file);

            previewImage.src = objectURL;

            previewContainer.classList.remove('hidden');

        });

    }


    // ============================
    // SUBMIT FORM
    // ============================

    form.addEventListener('submit', async (event) => {

        event.preventDefault();

        const title = document.getElementById('title').value.trim();
        const category = document.getElementById('category').value;
        const file = imageInput.files[0];

        console.log('TITLE:', title);
        console.log('CATEGORY:', category);
        console.log('FILE:', file);


        // Validasi
        if (!title) {

            alert('Judul foto wajib diisi.');

            return;

        }


        if (!category) {

            alert('Kategori wajib dipilih.');

            return;

        }


        if (!file) {

            alert('Silakan pilih foto terlebih dahulu.');

            return;

        }


        try {

            setLoading(true, 'Mengupload foto...');


            // ============================
            // 1. BUAT NAMA FILE UNIK
            // ============================

            const extension =
                file.name.split('.').pop().toLowerCase();

            const fileName =
                `${Date.now()}-${crypto.randomUUID()}.${extension}`;


            const filePath =
                `galeri/${fileName}`;


            console.log('FILE PATH:', filePath);


            // ============================
            // 2. UPLOAD KE STORAGE
            // ============================

            const { data: uploadData, error: uploadError } =
                await supabaseClient
                    .storage
                    .from('galeri')
                    .upload(filePath, file, {
                        cacheControl: '3600',
                        upsert: false
                    });


            console.log('UPLOAD DATA:', uploadData);
            console.log('UPLOAD ERROR:', uploadError);


            if (uploadError) {

                throw new Error(
                    'Gagal upload foto: ' +
                    uploadError.message
                );

            }


            // ============================
            // 3. AMBIL PUBLIC URL
            // ============================

            const { data: publicURLData } =
                supabaseClient
                    .storage
                    .from('galeri')
                    .getPublicUrl(filePath);


            const imageUrl =
                publicURLData.publicUrl;


            console.log('IMAGE URL:', imageUrl);


            if (!imageUrl) {

                throw new Error(
                    'URL foto tidak berhasil dibuat.'
                );

            }


            setLoading(
                true,
                'Menyimpan informasi foto...'
            );


            // ============================
            // 4. SIMPAN KE TABLE GALERI
            // ============================

            const { data: galeriData, error: galeriError } =
                await supabaseClient
                    .from('galeri')
                    .insert([
                        {
                            title: title,
                            category: category,
                            image_url: imageUrl
                        }
                    ])
                    .select();


            console.log('DATA GALERI:', galeriData);
            console.log('ERROR GALERI:', galeriError);


            if (galeriError) {

                throw new Error(
                    'Gagal menyimpan data galeri: ' +
                    galeriError.message
                );

            }


            alert('Foto berhasil ditambahkan.');

            window.location.href = 'galeri.html';


        } catch (error) {

            console.error(
                'GAGAL TAMBAH GALERI:',
                error
            );

            alert(
                'Gagal menambahkan foto: ' +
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
function setLoading(isLoading, text = 'Menyimpan...') {

    const button =
        document.getElementById('btnSimpan');

    const status =
        document.getElementById('uploadStatus');

    const statusText =
        document.getElementById('uploadStatusText');


    if (button) {

        button.disabled = isLoading;

        button.textContent =
            isLoading
                ? text
                : 'Simpan Foto';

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

        statusText.textContent = text;

    }

}