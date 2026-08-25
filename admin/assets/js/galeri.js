/**
 * admin/assets/js/galeri.js
 * Mengambil dan menampilkan data galeri dari Supabase
 */
/**
 * admin/assets/js/galeri.js
 */

document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM GALERI SIAP');

    loadGaleri();

    const searchInput = document.getElementById('searchGaleri');
    const filterKategori = document.getElementById('filterKategori');

    // ============================
    // SEARCH
    // ============================
    if (searchInput) {
        searchInput.addEventListener('input', () => {

            const keyword = searchInput.value
                .toLowerCase()
                .trim();

            loadGaleri(
                keyword,
                filterKategori ? filterKategori.value : ''
            );

        });
    }


    // ============================
    // FILTER KATEGORI
    // ============================
    if (filterKategori) {

        filterKategori.addEventListener('change', () => {

            loadGaleri(
                searchInput
                    ? searchInput.value.toLowerCase().trim()
                    : '',
                filterKategori.value
            );

        });

    }

});


/**
 * ============================
 * MENGAMBIL DATA GALERI
 * ============================
 */
async function loadGaleri(keyword = '', kategori = '') {

    console.log('LOAD GALERI DIJALANKAN');

    const tableBody = document.getElementById('galeriTableBody');

    if (!tableBody) {
        console.error('galeriTableBody tidak ditemukan!');
        return;
    }

    // Loading
    tableBody.innerHTML = `
        <tr>
            <td colspan="5"
                class="px-6 py-8 text-center text-slate-500">
                Memuat data galeri...
            </td>
        </tr>
    `;


    try {

        console.log('supabaseClient:', supabaseClient);

        let query = supabaseClient
            .from('galeri')
            .select('*')
            .order('created_at', {
                ascending: false
            });


        // ============================
        // SEARCH
        // ============================
        if (keyword) {

            query = query.or(
                `title.ilike.%${keyword}%,category.ilike.%${keyword}%`
            );

        }


        // ============================
        // FILTER KATEGORI
        // ============================
        if (kategori) {

            query = query.eq('category', kategori);

        }


        // Jalankan query
        const {
            data,
            error
        } = await query;


        console.log('DATA GALERI:', data);
        console.log('ERROR GALERI:', error);


        if (error) {
            throw error;
        }


        // ============================
        // DATA KOSONG
        // ============================
        if (!data || data.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td colspan="5"
                        class="px-6 py-8 text-center text-slate-500">

                        Belum ada foto di galeri.

                    </td>
                </tr>
            `;

            return;
        }


        // ============================
        // TAMPILKAN DATA
        // ============================
        tableBody.innerHTML = data.map(galeri => {

            return `
                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">

                    <!-- FOTO -->
                    <td class="px-6 py-4">

                        ${
                            galeri.image_url

                            ? `
                                <img
                                    src="${escapeHTML(galeri.image_url)}"
                                    alt="${escapeHTML(galeri.title || 'Foto Galeri')}"
                                    class="w-20 h-14 object-cover rounded-lg border border-slate-200"
                                >
                            `

                            : `
                                <div class="w-20 h-14 bg-slate-100 rounded-lg flex items-center justify-center text-xs text-slate-400">
                                    Tidak ada
                                </div>
                            `
                        }

                    </td>


                    <!-- JUDUL -->
                    <td class="px-6 py-4">

                        <div class="font-medium text-slate-800">

                            ${escapeHTML(galeri.title || '-')}

                        </div>

                    </td>


                    <!-- KATEGORI -->
                    <td class="px-6 py-4">

                        <span class="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">

                            ${escapeHTML(galeri.category || '-')}

                        </span>

                    </td>


                    <!-- TANGGAL -->
                    <td class="px-6 py-4 text-slate-500">

                        ${formatTanggal(galeri.created_at)}

                    </td>


                    <!-- AKSI -->
                    <td class="px-6 py-4 text-right whitespace-nowrap">

                        <button
                            type="button"
                            class="text-blue-600 hover:text-blue-800 font-medium mr-3"
                            onclick="editGaleri(${galeri.id})">

                            Edit

                        </button>

                        <button
                            type="button"
                            class="text-red-600 hover:text-red-800 font-medium"
                            onclick="hapusGaleri(${galeri.id})">

                            Hapus

                        </button>

                    </td>

                </tr>
            `;

        }).join('');


    } catch (error) {

        console.error('Gagal mengambil data galeri:', error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="5"
                    class="px-6 py-8 text-center text-red-500">

                    Gagal memuat data galeri.

                </td>
            </tr>
        `;

    }

}


/**
 * ============================
 * FORMAT TANGGAL
 * ============================
 */
function formatTanggal(tanggal) {

    if (!tanggal) {
        return '-';
    }

    const date = new Date(tanggal);

    if (isNaN(date.getTime())) {
        return '-';
    }

    return date.toLocaleDateString('id-ID', {

        day: '2-digit',
        month: 'long',
        year: 'numeric'

    });

}


/**
 * ============================
 * ESCAPE HTML
 * ============================
 */
function escapeHTML(text) {

    const div = document.createElement('div');

    div.textContent = text ?? '';

    return div.innerHTML;

}


/**
 * ============================
 * EDIT GALERI
 * ============================
 */
function editGaleri(id) {

    console.log('Membuka edit galeri:', id);

    if (!id) {

        alert('ID galeri tidak ditemukan.');

        return;

    }

    window.location.href =
        `edit-galeri.html?id=${encodeURIComponent(id)}`;

}


/**
 * ============================
 * HAPUS GALERI
 * ============================
 */
async function hapusGaleri(id) {

    if (!id) {

        alert('ID galeri tidak ditemukan.');

        return;

    }


    const konfirmasi = confirm(
        'Apakah Anda yakin ingin menghapus foto ini?\n\nFoto dan data galeri akan dihapus permanen.'
    );


    if (!konfirmasi) {

        return;

    }


    console.log(
        'Mencoba menghapus galeri:',
        id
    );


    try {

        // ==========================================
        // 1. AMBIL DATA GALERI
        // ==========================================

        const {
            data: galeri,
            error: getError
        } = await supabaseClient
            .from('galeri')
            .select('*')
            .eq('id', id)
            .single();


        if (getError) {

            throw getError;

        }


        console.log(
            'DATA YANG AKAN DIHAPUS:',
            galeri
        );


        // ==========================================
        // 2. AMBIL PATH FOTO
        // ==========================================

        const filePath =
            getStoragePath(galeri.image_url);


        console.log(
            'PATH FOTO:',
            filePath
        );


        // ==========================================
        // 3. HAPUS FOTO DARI STORAGE
        // ==========================================

        if (filePath) {

            const {
                data: storageData,
                error: storageError
            } = await supabaseClient
                .storage
                .from('galeri')
                .remove([
                    filePath
                ]);


            console.log(
                'STORAGE DELETE:',
                storageData
            );


            console.log(
                'STORAGE ERROR:',
                storageError
            );


            if (storageError) {

                console.warn(
                    'Foto Storage gagal dihapus:',
                    storageError.message
                );

            }

        }


        // ==========================================
        // 4. HAPUS DATA DARI DATABASE
        // ==========================================

        const {
            data: deleteData,
            error: deleteError
        } = await supabaseClient
            .from('galeri')
            .delete()
            .eq('id', id)
            .select();


        console.log(
            'DATABASE DELETE:',
            deleteData
        );


        console.log(
            'DATABASE ERROR:',
            deleteError
        );


        if (deleteError) {

            throw deleteError;

        }


        if (!deleteData || deleteData.length === 0) {

            alert(
                'Data tidak terhapus. Periksa policy DELETE pada Supabase.'
            );

            return;

        }


        // ==========================================
        // 5. BERHASIL
        // ==========================================

        alert(
            'Foto berhasil dihapus.'
        );


        await loadGaleri();


    } catch (error) {

        console.error(
            'GAGAL MENGHAPUS GALERI:',
            error
        );


        alert(
            'Gagal menghapus foto: ' +
            error.message
        );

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


    const marker =
        '/storage/v1/object/public/galeri/';


    const index =
        imageUrl.indexOf(marker);


    if (index === -1) {

        console.warn(
            'Path Storage tidak ditemukan:',
            imageUrl
        );

        return null;

    }


    return imageUrl.substring(
        index + marker.length
    );

}