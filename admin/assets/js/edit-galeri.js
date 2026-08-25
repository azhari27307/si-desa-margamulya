/**
 * edit-galeri.js
 * Edit data galeri Desa Margamulya
 */

console.log('EDIT-GALERI.JS BERHASIL DIMUAT');


document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM EDIT GALERI SIAP');

    const form = document.getElementById('formEditGaleri');
    const imageInput = document.getElementById('image');
    const currentImage = document.getElementById('currentImage');
    const previewContainer = document.getElementById('previewContainer');
    const previewImage = document.getElementById('previewImage');

    if (!form) {
        console.error('Form edit galeri tidak ditemukan.');
        return;
    }


    // ==========================================
    // AMBIL ID DARI URL
    // ==========================================

    const params = new URLSearchParams(window.location.search);

    const id = params.get('id');

    console.log('ID GALERI:', id);


    if (!id) {

        alert('ID galeri tidak ditemukan.');

        window.location.href = 'galeri.html';

        return;

    }


    // ==========================================
    // LOAD DATA GALERI
    // ==========================================

    loadDataGaleri(id);


    // ==========================================
    // PREVIEW FOTO BARU
    // ==========================================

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

                alert('File harus berupa gambar.');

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


    // ==========================================
    // SUBMIT EDIT
    // ==========================================

    form.addEventListener('submit', async (event) => {

        event.preventDefault();


        const title =
            document.getElementById('title').value.trim();

        const category =
            document.getElementById('category').value;

        const newFile =
            imageInput.files[0];


        // Validasi

        if (!title) {

            alert('Judul foto wajib diisi.');

            return;

        }


        if (!category) {

            alert('Kategori wajib dipilih.');

            return;

        }


        try {

            setLoading(true, 'Menyimpan perubahan...');


            // ==========================================
            // 1. AMBIL DATA LAMA
            // ==========================================

            const {
                data: oldData,
                error: oldError
            } = await supabaseClient
                .from('galeri')
                .select('*')
                .eq('id', id)
                .single();


            if (oldError) {

                throw oldError;

            }


            console.log('DATA LAMA:', oldData);


            let imageUrl = oldData.image_url;


            // ==========================================
            // 2. JIKA ADA FOTO BARU
            // ==========================================

            if (newFile) {

                setLoading(true, 'Mengupload foto baru...');


                const extension =
                    newFile.name
                        .split('.')
                        .pop()
                        .toLowerCase();


                const fileName =
                    `${Date.now()}-${crypto.randomUUID()}.${extension}`;


                const filePath =
                    `galeri/${fileName}`;


                console.log('FILE BARU:', filePath);


                // Upload foto baru

                const {
                    data: uploadData,
                    error: uploadError
                } = await supabaseClient
                    .storage
                    .from('galeri')
                    .upload(filePath, newFile, {
                        cacheControl: '3600',
                        upsert: false
                    });


                console.log('UPLOAD:', uploadData);
                console.log('UPLOAD ERROR:', uploadError);


                if (uploadError) {

                    throw new Error(
                        'Gagal upload foto baru: ' +
                        uploadError.message
                    );

                }


                // Ambil URL

                const {
                    data: publicURLData
                } = supabaseClient
                    .storage
                    .from('galeri')
                    .getPublicUrl(filePath);


                imageUrl =
                    publicURLData.publicUrl;


                if (!imageUrl) {

                    throw new Error(
                        'URL foto baru tidak berhasil dibuat.'
                    );

                }


                // ==========================================
                // HAPUS FOTO LAMA
                // ==========================================

                const oldFilePath =
                    getStoragePath(oldData.image_url);


                if (oldFilePath) {

                    console.log(
                        'Menghapus foto lama:',
                        oldFilePath
                    );


                    const {
                        data: removeData,
                        error: removeError
                    } = await supabaseClient
                        .storage
                        .from('galeri')
                        .remove([oldFilePath]);


                    console.log(
                        'REMOVE DATA:',
                        removeData
                    );

                    console.log(
                        'REMOVE ERROR:',
                        removeError
                    );


                    if (removeError) {

                        console.warn(
                            'Foto lama gagal dihapus:',
                            removeError.message
                        );

                    }

                }

            }


            // ==========================================
            // 3. UPDATE DATABASE
            // ==========================================

            setLoading(
                true,
                'Menyimpan informasi...'
            );


            const {
                data: updateData,
                error: updateError
            } = await supabaseClient
                .from('galeri')
                .update({
                    title: title,
                    category: category,
                    image_url: imageUrl
                })
                .eq('id', id)
                .select();


            console.log(
                'UPDATE DATA:',
                updateData
            );

            console.log(
                'UPDATE ERROR:',
                updateError
            );


            if (updateError) {

                throw updateError;

            }


            alert('Foto berhasil diperbarui.');


            window.location.href =
                'galeri.html';


        } catch (error) {

            console.error(
                'GAGAL EDIT GALERI:',
                error
            );


            alert(
                'Gagal memperbarui foto: ' +
                error.message
            );

        } finally {

            setLoading(false);

        }

    });

});


/**
 * ==========================================
 * LOAD DATA
 * ==========================================
 */

async function loadDataGaleri(id) {

    try {

        const {
            data,
            error
        } = await supabaseClient
            .from('galeri')
            .select('*')
            .eq('id', id)
            .single();


        if (error) {

            throw error;

        }


        console.log(
            'DATA GALERI UNTUK EDIT:',
            data
        );


        document.getElementById('title').value =
            data.title || '';


        document.getElementById('category').value =
            data.category || '';


        const currentImage =
            document.getElementById('currentImage');


        if (data.image_url) {

            currentImage.src =
                data.image_url;

        } else {

            currentImage.classList.add('hidden');

        }


    } catch (error) {

        console.error(
            'Gagal mengambil data galeri:',
            error
        );


        alert(
            'Data galeri tidak ditemukan.'
        );


        window.location.href =
            'galeri.html';

    }

}


/**
 * ==========================================
 * MENGAMBIL PATH FILE STORAGE
 * ==========================================
 */

function getStoragePath(imageUrl) {

    if (!imageUrl) {

        return null;

    }


    try {

        const marker =
            '/storage/v1/object/public/galeri/';


        const index =
            imageUrl.indexOf(marker);


        if (index === -1) {

            console.warn(
                'Path storage tidak ditemukan dari URL:',
                imageUrl
            );

            return null;

        }


        return imageUrl
            .substring(index + marker.length);

    } catch (error) {

        console.error(
            'Gagal mengambil path storage:',
            error
        );

        return null;

    }

}


/**
 * ==========================================
 * LOADING
 * ==========================================
 */

function setLoading(
    isLoading,
    text = 'Menyimpan...'
) {

    const button =
        document.getElementById('btnSimpan');

    const status =
        document.getElementById('uploadStatus');

    const statusText =
        document.getElementById('uploadStatusText');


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