/**
 * admin/assets/js/edit-berita.js
 *
 * EDIT BERITA
 * - Memuat data berita
 * - Menampilkan gambar lama
 * - Memilih gambar dari komputer
 * - Preview gambar
 * - Upload gambar ke Supabase Storage
 * - Update data berita
 */

console.log('EDIT-BERITA.JS BERHASIL DIMUAT');


// =====================================================
// VARIABEL GLOBAL
// =====================================================

let gambarBaru = null;
let gambarLama = null;


// =====================================================
// DOM READY
// =====================================================

document.addEventListener('DOMContentLoaded', async () => {

    console.log('DOM EDIT BERITA SIAP');


    const id = getBeritaId();

    console.log('ID BERITA DARI URL:', id);


    if (!id) {

        alert('ID berita tidak ditemukan.');

        return;

    }


    // =================================================
    // LOAD DATA
    // =================================================

    await loadBeritaDetail(id);


    // =================================================
    // FORM SUBMIT
    // =================================================

    const form =
        document.getElementById('formEditBerita');


    console.log('FORM:', form);


    if (form) {

        form.addEventListener(
            'submit',
            async function (e) {

                e.preventDefault();

                console.log(
                    'TOMBOL SIMPAN DITEKAN'
                );


                await updateBerita(id);

            }
        );

    } else {

        console.error(
            'FORM formEditBerita TIDAK DITEMUKAN'
        );

    }


    // =================================================
    // INPUT FILE GAMBAR
    // =================================================

    const inputGambar =
        document.getElementById('gambarFile');

    const previewGambar =
        document.getElementById('previewGambar');

    const namaFileGambar =
        document.getElementById('namaFileGambar');


    if (inputGambar) {

        inputGambar.addEventListener(
            'change',
            function () {

                const file =
                    this.files?.[0];


                // Tidak ada file
                if (!file) {

                    gambarBaru = null;

                    if (namaFileGambar) {

                        namaFileGambar.innerText =
                            'Belum memilih gambar baru';

                    }

                    return;

                }


                console.log(
                    'FILE DIPILIH:',
                    file
                );


                // =====================================
                // VALIDASI FORMAT
                // =====================================

                const formatDiizinkan = [
                    'image/jpeg',
                    'image/png',
                    'image/webp'
                ];


                if (
                    !formatDiizinkan.includes(
                        file.type
                    )
                ) {

                    alert(
                        'Format gambar tidak didukung.\n\n' +
                        'Gunakan JPG, PNG, atau WEBP.'
                    );


                    inputGambar.value = '';

                    gambarBaru = null;

                    return;

                }


                // =====================================
                // VALIDASI UKURAN
                // Maksimal 5 MB
                // =====================================

                const maxSize =
                    5 * 1024 * 1024;


                if (file.size > maxSize) {

                    alert(
                        'Ukuran gambar terlalu besar.\n\n' +
                        'Maksimal ukuran gambar adalah 5 MB.'
                    );


                    inputGambar.value = '';

                    gambarBaru = null;

                    return;

                }


                // Simpan file baru
                gambarBaru = file;


                // Tampilkan nama file
                if (namaFileGambar) {

                    namaFileGambar.innerText =
                        file.name;

                }


                // =====================================
                // PREVIEW
                // =====================================

                if (previewGambar) {

                    const objectUrl =
                        URL.createObjectURL(file);


                    previewGambar.src =
                        objectUrl;


                    previewGambar.classList.remove(
                        'hidden'
                    );

                }

            }
        );

    }

});


// =====================================================
// AMBIL ID BERITA DARI URL
// =====================================================

function getBeritaId() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    return params.get('id');

}


// =====================================================
// LOAD BERITA
// =====================================================

async function loadBeritaDetail(id) {

    console.log(
        'MENGAMBIL DATA ID:',
        id
    );


    try {

        const {
            data,
            error
        } = await supabaseClient

            .from('berita')

            .select('*')

            .eq('id', id)

            .single();


        console.log(
            'DATA DARI SUPABASE:',
            data
        );

        console.log(
            'ERROR LOAD:',
            error
        );


        if (error) {

            throw error;

        }


        if (!data) {

            alert(
                'Data berita tidak ditemukan.'
            );

            return;

        }


        // Simpan URL gambar lama
        gambarLama =
            data.image_url || null;


        // =================================================
        // ISI FORM
        // =================================================

        const judul =
            document.getElementById('judul');

        const slug =
            document.getElementById('slug');

        const ringkasan =
            document.getElementById(
                'ringkasan'
            );

        const isi =
            document.getElementById('isi');

        const kategori =
            document.getElementById(
                'kategori'
            );

        const penulis =
            document.getElementById(
                'penulis'
            );


        if (judul) {

            judul.value =
                data.title || '';

        }


        if (slug) {

            slug.value =
                data.slug || '';

        }


        if (ringkasan) {

            ringkasan.value =
                data.excerpt || '';

        }


        if (isi) {

            isi.value =
                data.content || '';

        }


        if (kategori) {

            kategori.value =
                data.category || '';

        }


        if (penulis) {

            penulis.value =
                data.author || '';

        }


        // =================================================
        // GAMBAR LAMA
        // =================================================

        const preview =
            document.getElementById(
                'previewGambar'
            );


        const noImage =
            document.getElementById(
                'noImage'
            );


        const namaFileGambar =
            document.getElementById(
                'namaFileGambar'
            );


        if (
            preview &&
            data.image_url
        ) {

            preview.src =
                data.image_url;


            preview.classList.remove(
                'hidden'
            );


            if (noImage) {

                noImage.classList.add(
                    'hidden'
                );

            }


            if (namaFileGambar) {

                namaFileGambar.innerText =
                    'Gambar saat ini digunakan. Pilih gambar baru jika ingin menggantinya.';

            }

        }


        console.log(
            'FORM BERHASIL DIISI'
        );


    } catch (error) {

        console.error(
            'GAGAL LOAD BERITA:',
            error
        );


        alert(
            'Gagal memuat berita: ' +
            error.message
        );

    }

}


// =====================================================
// UPLOAD GAMBAR KE SUPABASE STORAGE
// =====================================================

async function uploadGambar(file) {

    console.log(
        'MULAI UPLOAD GAMBAR'
    );


    if (!file) {

        return null;

    }


    // =================================================
    // BUAT NAMA FILE UNIK
    // =================================================

    const extension =
        file.name
            .split('.')
            .pop()
            .toLowerCase();


    const namaUnik =
        'berita-' +
        Date.now() +
        '-' +
        Math.random()
            .toString(36)
            .substring(2, 8) +
        '.' +
        extension;


    // Folder di bucket
    const filePath =
        'berita/' + namaUnik;


    console.log(
        'PATH UPLOAD:',
        filePath
    );


    // =================================================
    // UPLOAD KE BUCKET "berita"
    // =================================================

    const {
        error: uploadError
    } = await supabaseClient

        .storage

        .from('berita')

        .upload(
            filePath,
            file,
            {
                cacheControl: '3600',

                upsert: false,

                contentType: file.type

            }
        );


    if (uploadError) {

        console.error(
            'ERROR UPLOAD:',
            uploadError
        );


        throw uploadError;

    }


    // =================================================
    // AMBIL PUBLIC URL
    // =================================================

    const {
        data
    } = supabaseClient

        .storage

        .from('berita')

        .getPublicUrl(
            filePath
        );


    if (
        !data ||
        !data.publicUrl
    ) {

        throw new Error(
            'URL gambar gagal dibuat.'
        );

    }


    console.log(
        'PUBLIC URL:',
        data.publicUrl
    );


    return data.publicUrl;

}


// =====================================================
// UPDATE BERITA
// =====================================================

async function updateBerita(id) {

    console.log(
        '============================'
    );

    console.log(
        'MULAI UPDATE BERITA'
    );

    console.log(
        'ID:',
        id
    );

    console.log(
        '============================'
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


    const btnSimpan =
        document.getElementById(
            'btnSimpan'
        );


    if (btnSimpan) {

        btnSimpan.disabled =
            true;

        btnSimpan.innerText =
            'Menyimpan...';

    }


    try {

        // =================================================
        // GAMBAR
        // =================================================

        let imageUrl =
            gambarLama || null;


        // =================================================
        // JIKA ADA GAMBAR BARU
        // UPLOAD TERLEBIH DAHULU
        // =================================================

        if (gambarBaru) {

            console.log(
                'ADA GAMBAR BARU, UPLOAD DIMULAI...'
            );


            imageUrl =
                await uploadGambar(
                    gambarBaru
                );


            console.log(
                'GAMBAR BARU BERHASIL DIUPLOAD:',
                imageUrl
            );

        } else {

            console.log(
                'TIDAK ADA GAMBAR BARU.'
            );

            console.log(
                'GUNAKAN GAMBAR LAMA:',
                imageUrl
            );

        }


        // =================================================
        // DATA UPDATE
        // =================================================

        const updateData = {

            title:
                judul,

            slug:
                slug,

            excerpt:
                ringkasan,

            content:
                isi,

            category:
                kategori,

            image_url:
                imageUrl,

            author:
                penulis ||
                'Admin SI-Desa Margamulya',

            updated_at:
                new Date()
                    .toISOString()

        };


        console.log(
            'DATA UPDATE:',
            updateData
        );


        // =================================================
// UPDATE DATABASE
// =================================================

console.log('MULAI UPDATE DATABASE...');
console.log(
    'IMAGE URL YANG AKAN DISIMPAN:',
    imageUrl
);


const {
    data: hasilUpdate,
    error: updateError
} = await supabaseClient

    .from('berita')

    .update(updateData)

    .eq('id', id)

    .select('id, image_url');


console.log(
    'HASIL UPDATE DATABASE:',
    hasilUpdate
);

console.log(
    'ERROR UPDATE DATABASE:',
    updateError
);


// =================================================
// CEK ERROR
// =================================================

if (updateError) {

    console.error(
        'UPDATE DATABASE GAGAL:',
        updateError
    );

    throw updateError;

}


// =================================================
// CEK APAKAH ADA BARIS YANG TERUPDATE
// =================================================

if (
    !hasilUpdate ||
    hasilUpdate.length === 0
) {

    throw new Error(
        'Data berita tidak berubah. Periksa RLS UPDATE pada tabel berita.'
    );

}


// =================================================
// CEK IMAGE URL
// =================================================

const dataBerita =
    hasilUpdate[0];


console.log(
    'IMAGE URL DI DATABASE:',
    dataBerita.image_url
);


if (
    imageUrl &&
    dataBerita.image_url !== imageUrl
) {

    throw new Error(
        'Gambar berhasil diupload tetapi URL gambar tidak tersimpan ke database.'
    );

}


console.log(
    'DATABASE BERHASIL DIPERBARUI'
);

        // =================================================
        // BERHASIL
        // =================================================

        alert(
            'Berita berhasil diperbarui!'
        );


        window.location.href =
            'berita.html';


    } catch (error) {

        console.error(
            'GAGAL UPDATE:',
            error
        );


        alert(
            'Gagal menyimpan perubahan: ' +
            error.message
        );


        if (btnSimpan) {

            btnSimpan.disabled =
                false;

            btnSimpan.innerText =
                'Simpan Perubahan';

        }

    }

}