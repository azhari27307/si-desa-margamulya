/**
 * =========================================================
 * UMKM ADMIN - SI-DESA MARGAMULYA
 * =========================================================
 */

let semuaUMKM = [];


/**
 * =========================================================
 * SAAT HALAMAN SELESAI DIMUAT
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    loadUMKM();

    const searchInput =
        document.getElementById('search-umkm');


    if (searchInput) {

        searchInput.addEventListener('input', () => {

            const keyword =
                searchInput.value
                    .toLowerCase()
                    .trim();


            const hasil =
                semuaUMKM.filter((umkm) => {

                    return (
                        (umkm.name || '')
                            .toLowerCase()
                            .includes(keyword) ||

                        (umkm.category || '')
                            .toLowerCase()
                            .includes(keyword) ||

                        (umkm.owner_name || '')
                            .toLowerCase()
                            .includes(keyword)
                    );

                });


            renderUMKM(hasil);

        });

    }

});


/**
 * =========================================================
 * AMBIL DATA UMKM
 * =========================================================
 */

async function loadUMKM() {

    const tableBody =
        document.getElementById('umkm-table-body');


    try {

        const {
            data,
            error
        } = await supabaseClient

            .from('umkm')

            .select('*')

            .order('created_at', {
                ascending: false
            });


        if (error) {
            throw error;
        }


        semuaUMKM =
            data || [];


        renderUMKM(semuaUMKM);


    } catch (error) {

        console.error(
            'Gagal mengambil data UMKM:',
            error
        );


        if (tableBody) {

            tableBody.innerHTML = `
                <tr>

                    <td
                        colspan="7"
                        class="px-6 py-12 text-center text-red-500"
                    >
                        Gagal memuat data UMKM.
                    </td>

                </tr>
            `;

        }

    }

}


/**
 * =========================================================
 * TAMPILKAN DATA UMKM
 * =========================================================
 */

function renderUMKM(data) {

    const tableBody =
        document.getElementById('umkm-table-body');


    if (!tableBody) {
        return;
    }


    if (!data || data.length === 0) {

        tableBody.innerHTML = `
            <tr>

                <td
                    colspan="7"
                    class="px-6 py-12 text-center text-slate-400"
                >
                    Belum ada data UMKM.
                </td>

            </tr>
        `;

        return;

    }


    tableBody.innerHTML =

        data.map((umkm) => {

            const image =
                umkm.image_url ||
                'https://placehold.co/80x80?text=UMKM';


            /**
             * =================================================
             * STATUS UNGGULAN
             * =================================================
             */

            const statusUnggulan =
                umkm.is_featured === true

                    ? `
                        <span
                            class="inline-flex items-center gap-1.5
                            px-3 py-1.5
                            rounded-full
                            bg-amber-50
                            text-amber-600
                            text-xs
                            font-semibold"
                        >

                            <span>
                                ★
                            </span>

                            Unggulan

                        </span>
                    `

                    : `
                        <span
                            class="inline-flex
                            px-3 py-1.5
                            rounded-full
                            bg-slate-100
                            text-slate-500
                            text-xs
                            font-medium"
                        >
                            Bukan Unggulan
                        </span>
                    `;


            /**
             * =================================================
             * TOMBOL UNGGULAN
             * =================================================
             */

            const tombolUnggulan =

                umkm.is_featured === true

                    ? `
                        <button
                            type="button"
                            onclick="batalkanUnggulan(${umkm.id})"
                            class="px-3 py-2
                            rounded-lg
                            bg-amber-50
                            text-amber-600
                            hover:bg-amber-100
                            text-xs
                            font-medium
                            transition-colors"
                        >
                            Batalkan Unggulan
                        </button>
                    `

                    : `
                        <button
                            type="button"
                            onclick="jadikanUnggulan(${umkm.id})"
                            class="px-3 py-2
                            rounded-lg
                            bg-green-50
                            text-primary
                            hover:bg-green-100
                            text-xs
                            font-medium
                            transition-colors"
                        >
                            ★ Jadikan Unggulan
                        </button>
                    `;


            return `

                <tr
                    class="hover:bg-slate-50
                    transition-colors"
                >

                    <!-- UMKM -->

                    <td class="px-6 py-4">

                        <div
                            class="flex items-center gap-3"
                        >

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(
                                    umkm.name || 'UMKM'
                                )}"
                                class="w-12 h-12
                                rounded-xl
                                object-cover
                                border border-slate-100"
                            >


                            <div>

                                <p
                                    class="font-semibold
                                    text-slate-800"
                                >
                                    ${escapeHTML(
                                        umkm.name || '-'
                                    )}
                                </p>


                                <p
                                    class="text-xs
                                    text-slate-400
                                    mt-1"
                                >
                                    ID #${umkm.id}
                                </p>

                            </div>

                        </div>

                    </td>


                    <!-- KATEGORI -->

                    <td class="px-6 py-4">

                        <span
                            class="inline-flex
                            px-3 py-1
                            rounded-full
                            bg-green-50
                            text-primary
                            text-xs
                            font-medium"
                        >

                            ${escapeHTML(
                                umkm.category || '-'
                            )}

                        </span>

                    </td>


                    <!-- PEMILIK -->

                    <td
                        class="px-6 py-4
                        text-slate-600"
                    >

                        ${escapeHTML(
                            umkm.owner_name || '-'
                        )}

                    </td>


                    <!-- KONTAK -->

                    <td
                        class="px-6 py-4
                        text-slate-600"
                    >

                        ${escapeHTML(
                            umkm.phone || '-'
                        )}

                    </td>


                    <!-- HARGA -->

                    <td
                        class="px-6 py-4
                        text-slate-600"
                    >

                        ${escapeHTML(
                            umkm.price_range || '-'
                        )}

                    </td>


                    <!-- STATUS -->

                    <td class="px-6 py-4">

                        ${statusUnggulan}

                    </td>


                    <!-- AKSI -->

                    <td class="px-6 py-4">

                        <div
                            class="flex
                            items-center
                            justify-end
                            gap-2
                            flex-wrap"
                        >

                            ${tombolUnggulan}


                            <a
                                href="edit-umkm.html?id=${umkm.id}"
                                class="px-3 py-2
                                rounded-lg
                                bg-blue-50
                                text-blue-600
                                hover:bg-blue-100
                                text-xs
                                font-medium"
                            >
                                Edit
                            </a>


                            <button
                                type="button"
                                onclick="hapusUMKM(${umkm.id})"
                                class="px-3 py-2
                                rounded-lg
                                bg-red-50
                                text-red-600
                                hover:bg-red-100
                                text-xs
                                font-medium"
                            >
                                Hapus
                            </button>

                        </div>

                    </td>

                </tr>

            `;

        }).join('');

}


/**
 * =========================================================
 * JADIKAN UMKM SEBAGAI UNGGULAN
 * =========================================================
 */

async function jadikanUnggulan(id) {

    const konfirmasi =
        confirm(
            'Jadikan UMKM ini sebagai UMKM unggulan?\n\n' +
            'UMKM unggulan sebelumnya akan otomatis diganti.'
        );


    if (!konfirmasi) {
        return;
    }


    try {

        /**
         * ---------------------------------------------
         * 1. Hilangkan status unggulan dari semua UMKM
         * ---------------------------------------------
         */

        const {
            error: resetError
        } = await supabaseClient

            .from('umkm')

            .update({
                is_featured: false
            })

            .eq('is_featured', true);


        if (resetError) {
            throw resetError;
        }


        /**
         * ---------------------------------------------
         * 2. Jadikan UMKM yang dipilih sebagai unggulan
         * ---------------------------------------------
         */

        const {
            error: updateError
        } = await supabaseClient

            .from('umkm')

            .update({
                is_featured: true
            })

            .eq('id', id);


        if (updateError) {
            throw updateError;
        }


        /**
         * ---------------------------------------------
         * 3. Beri notifikasi
         * ---------------------------------------------
         */

        if (window.Toast) {

            Toast.show(
                'UMKM berhasil dijadikan unggulan.',
                'success'
            );

        }


        /**
         * ---------------------------------------------
         * 4. Muat ulang data
         * ---------------------------------------------
         */

        await loadUMKM();


    } catch (error) {

        console.error(
            'Gagal menjadikan UMKM unggulan:',
            error
        );


        if (window.Toast) {

            Toast.show(
                'Gagal menjadikan UMKM unggulan.',
                'error'
            );

        }

    }

}


/**
 * =========================================================
 * BATALKAN UMKM UNGGULAN
 * =========================================================
 */

async function batalkanUnggulan(id) {

    const konfirmasi =
        confirm(
            'Batalkan status UMKM unggulan ini?'
        );


    if (!konfirmasi) {
        return;
    }


    try {

        const {
            error
        } = await supabaseClient

            .from('umkm')

            .update({
                is_featured: false
            })

            .eq('id', id);


        if (error) {
            throw error;
        }


        if (window.Toast) {

            Toast.show(
                'Status UMKM unggulan dibatalkan.',
                'success'
            );

        }


        await loadUMKM();


    } catch (error) {

        console.error(
            'Gagal membatalkan UMKM unggulan:',
            error
        );


        if (window.Toast) {

            Toast.show(
                'Gagal membatalkan status unggulan.',
                'error'
            );

        }

    }

}


/**
 * =========================================================
 * HAPUS UMKM
 * =========================================================
 */

async function hapusUMKM(id) {

    const konfirmasi =
        confirm(
            'Apakah Anda yakin ingin menghapus UMKM ini?'
        );


    if (!konfirmasi) {
        return;
    }


    try {

        /**
         * Ambil foto terlebih dahulu
         */

        const {
            data: umkm,
            error: fetchError
        } = await supabaseClient

            .from('umkm')

            .select('image_url')

            .eq('id', id)

            .single();


        if (fetchError) {
            throw fetchError;
        }


        /**
         * Hapus data database
         */

        const {
            error: deleteError
        } = await supabaseClient

            .from('umkm')

            .delete()

            .eq('id', id);


        if (deleteError) {
            throw deleteError;
        }


        /**
         * Hapus foto dari Storage
         */

        if (
            umkm &&
            umkm.image_url
        ) {

            const path =
                getStoragePathFromURL(
                    umkm.image_url
                );


            if (path) {

                const {
                    error: storageError
                } = await supabaseClient

                    .storage

                    .from('umkm')

                    .remove([path]);


                if (storageError) {

                    console.warn(
                        'Foto berhasil dihapus dari database, tetapi file storage gagal dihapus:',
                        storageError
                    );

                }

            }

        }


        if (window.Toast) {

            Toast.show(
                'Data UMKM berhasil dihapus.',
                'success'
            );

        }


        await loadUMKM();


    } catch (error) {

        console.error(
            'Gagal menghapus data UMKM:',
            error
        );


        if (window.Toast) {

            Toast.show(
                'Gagal menghapus data UMKM.',
                'error'
            );

        }

    }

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


/**
 * =========================================================
 * ESCAPE HTML
 * =========================================================
 */

function escapeHTML(value) {

    return String(value ?? '')

        .replace(/&/g, '&amp;')

        .replace(/</g, '&lt;')

        .replace(/>/g, '&gt;')

        .replace(/"/g, '&quot;')

        .replace(/'/g, '&#039;');

}