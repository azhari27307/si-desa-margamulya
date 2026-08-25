/**
 * =========================================================
 * UMKM PUBLIC - SI-DESA MARGAMULYA
 * =========================================================
 */

let semuaUMKMPublik = [];

let kategoriAktif = 'Semua';

let keywordAktif = '';


/**
 * =========================================================
 * SAAT HALAMAN SELESAI DIMUAT
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', () => {

    loadUMKMUnggulan();

    loadUMKMPublik();

    setupSearch();

    setupFilterKategori();

});


/**
 * =========================================================
 * SEARCH UMKM
 * =========================================================
 */

function setupSearch() {

    const searchInput = document.getElementById('searchInput');

    if (!searchInput) {
        console.error('❌ searchInput tidak ditemukan.');
        return;
    }

    console.log('✅ Search UMKM berhasil dipasang.');

    searchInput.addEventListener('input', function () {

        keywordAktif = this.value
            .toLowerCase()
            .trim();

        console.log('Pencarian:', keywordAktif);

        filterUMKM();

    });

}


/**
 * =========================================================
 * FILTER KATEGORI
 * =========================================================
 */

function setupFilterKategori() {

    const filterButtons =
        document.querySelectorAll('.filter-btn');


    if (!filterButtons.length) {
        console.warn('Tombol filter kategori tidak ditemukan.');
        return;
    }


    filterButtons.forEach((button) => {

        button.addEventListener('click', () => {

            kategoriAktif =
                button.dataset.filter || 'Semua';


            /*
             * Ubah tampilan tombol aktif.
             */

            filterButtons.forEach((btn) => {

                btn.classList.remove(
                    'bg-primary',
                    'text-white',
                    'shadow-md',
                    'shadow-primary/20'
                );

                btn.classList.add(
                    'bg-slate-50',
                    'text-slate-600'
                );

            });


            /*
             * Tombol yang dipilih menjadi aktif.
             */

            button.classList.remove(
                'bg-slate-50',
                'text-slate-600'
            );

            button.classList.add(
                'bg-primary',
                'text-white',
                'shadow-md',
                'shadow-primary/20'
            );


            filterUMKM();

        });

    });

}


/**
 * =========================================================
 * FILTER UMKM
 * =========================================================
 */

function filterUMKM() {

    const hasil = semuaUMKMPublik.filter((umkm) => {

        const nama =
            (umkm.name || '').toLowerCase();

        const kategori =
            (umkm.category || '').toLowerCase();

        const pemilik =
            (umkm.owner_name || '').toLowerCase();

        const deskripsi =
            (umkm.description || '').toLowerCase();


        /*
         * FILTER KATEGORI
         */

        const cocokKategori =
            kategoriAktif === 'Semua' ||
            kategori === kategoriAktif.toLowerCase();


        /*
         * FILTER PENCARIAN
         */

        const cocokPencarian =
            keywordAktif === '' ||

            nama.includes(keywordAktif) ||

            kategori.includes(keywordAktif) ||

            pemilik.includes(keywordAktif) ||

            deskripsi.includes(keywordAktif);


        return cocokKategori && cocokPencarian;

    });


    console.log(
        'Hasil pencarian:',
        hasil
    );


    renderUMKMPublik(hasil);

}

/**
 * =========================================================
 * AMBIL DATA UMKM DARI SUPABASE
 * =========================================================
 */

/**
 * =========================================================
 * AMBIL DATA UMKM DARI SUPABASE
 * UMKM UNGGULAN TIDAK DITAMPILKAN DI DAFTAR
 * =========================================================
 */

async function loadUMKMPublik() {

    const container =
        document.getElementById('umkm-list');

    if (!container) {
        console.warn('Container UMKM tidak ditemukan.');
        return;
    }


    container.innerHTML = `
        <div class="col-span-full text-center py-12 text-slate-400">
            Memuat data UMKM...
        </div>
    `;


    try {

        const {
            data,
            error
        } = await supabaseClient
            .from('umkm')
            .select('*')
            .eq('is_featured', false)
            .order('created_at', {
                ascending: false
            });


        if (error) {
            throw error;
        }


        /*
         * Simpan data UMKM non-unggulan
         * ke variabel global.
         */
        semuaUMKMPublik = data || [];


        /*
         * Tampilkan UMKM non-unggulan
         * pada daftar utama.
         */
        renderUMKMPublik(semuaUMKMPublik);


    } catch (error) {

        console.error(
            'Gagal mengambil data UMKM:',
            error
        );


        container.innerHTML = `
            <div class="col-span-full text-center py-12">

                <div class="text-red-500 font-semibold mb-2">
                    Gagal memuat data UMKM.
                </div>

                <p class="text-sm text-slate-400">
                    Silakan coba beberapa saat lagi.
                </p>

            </div>
        `;

    }

}


/**
 * =========================================================
 * TAMPILKAN DATA UMKM
 * =========================================================
 */

function renderUMKMPublik(data) {

    const container =
        document.getElementById('umkm-list');


    if (!container) {
        return;
    }


    if (!data || data.length === 0) {

        container.innerHTML = `
            <div class="col-span-full text-center py-16">

                <div class="w-16 h-16 mx-auto mb-4
                    bg-slate-100 rounded-full
                    flex items-center justify-center">

                    <svg
                        class="w-8 h-8 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4"
                        />
                    </svg>

                </div>

                <h3 class="font-semibold text-slate-700">
                    Belum ada UMKM
                </h3>

                <p class="text-sm text-slate-400 mt-1">
                    Data UMKM Desa Margamulya belum tersedia.
                </p>

            </div>
        `;

        return;
    }


    container.innerHTML =
        data.map((umkm) => {

            const image =
                umkm.image_url ||
                'https://placehold.co/600x400?text=UMKM';


            return `
                <article
                    class="bg-white rounded-2xl
                    border border-slate-100
                    shadow-sm overflow-hidden
                    hover:shadow-xl
                    hover:-translate-y-1
                    transition-all duration-300"
                >

                    <!-- Foto -->
                    <div class="relative h-52 overflow-hidden">

                        <img
                            src="${escapeHTMLPublic(image)}"
                            alt="${escapeHTMLPublic(umkm.name || 'UMKM')}"
                            class="w-full h-full object-cover
                            transition-transform duration-500
                            hover:scale-105"
                        >

                        <!-- Kategori -->
                        <div class="absolute top-4 left-4">

                            <span
                                class="inline-flex
                                px-3 py-1.5
                                rounded-full
                                bg-white/95
                                backdrop-blur-sm
                                text-primary
                                text-xs
                                font-semibold
                                shadow-sm"
                            >
                                ${escapeHTMLPublic(
                                    umkm.category || 'UMKM'
                                )}
                            </span>

                        </div>

                    </div>


                    <!-- Informasi -->
                    <div class="p-5">

                        <h3
                            class="text-lg font-bold
                            text-slate-800"
                        >
                            ${escapeHTMLPublic(
                                umkm.name || '-'
                            )}
                        </h3>


                        <!-- Pemilik -->
                        <div
                            class="flex items-center gap-2
                            mt-3 text-sm text-slate-500"
                        >

                            <svg
                                class="w-4 h-4 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>

                            <span>
                                ${escapeHTMLPublic(
                                    umkm.owner_name || '-'
                                )}
                            </span>

                        </div>


                        <!-- Harga -->
                        <div
                            class="flex items-center gap-2
                            mt-2 text-sm text-slate-500"
                        >

                            <svg
                                class="w-4 h-4 text-primary"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                                />
                            </svg>

                            <span>
                                ${escapeHTMLPublic(
                                    umkm.price_range || '-'
                                )}
                            </span>

                        </div>
                    <!-- Lihat Detail -->
                    <a
                        href="detail-umkm.html?id=${umkm.id}"
                        class="mt-5 w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-green-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                    >
                        Lihat Detail

                        <svg
                            class="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                        </svg>
                    </a>

                            

                                        </div>

                                    </article>
                                `;

                            }).join('');

                    }



/**
 * =========================================================
 * ESCAPE HTML
 * =========================================================
 */

function escapeHTMLPublic(value) {

    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

}
async function loadUMKMUnggulan() {

    const container = document.getElementById('umkm-unggulan');

    if (!container) {
        return;
    }

    try {

        const {
            data,
            error
        } = await supabaseClient
            .from('umkm')
            .select('*')
            .eq('is_featured', true)
            .limit(1);

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {

            container.innerHTML = `
                <div class="bg-white rounded-3xl p-10 text-center">
                    <h3 class="text-xl font-bold text-slate-700">
                        Belum ada UMKM unggulan
                    </h3>

                    <p class="text-slate-400 mt-2">
                        Data UMKM belum tersedia.
                    </p>
                </div>
            `;

            return;
        }

        const umkm = data[0];

        const image =
            umkm.image_url ||
            'https://placehold.co/800x600?text=UMKM';

        container.innerHTML = `

            <div class="grid lg:grid-cols-2 bg-white rounded-3xl
                        overflow-hidden shadow-sm
                        border border-slate-100">

                <!-- FOTO -->

                <div class="relative h-80 lg:h-[450px]">

                    <img
                        src="${escapeHTMLPublic(image)}"
                        alt="${escapeHTMLPublic(umkm.name)}"
                        class="w-full h-full object-cover"
                    >

                    <div class="absolute top-5 left-5">

                        <span class="inline-flex
                                     px-4 py-2
                                     rounded-xl
                                     bg-amber-500
                                     text-white
                                     text-sm
                                     font-semibold
                                     shadow-lg">

                            Unggulan

                        </span>

                    </div>

                </div>


                <!-- INFORMASI -->

                <div class="p-8 lg:p-12 flex flex-col justify-center">

                    <p class="text-sm font-bold
                              text-amber-600 uppercase tracking-wider">

                        ${escapeHTMLPublic(
                            umkm.category || 'UMKM Desa'
                        )}

                    </p>


                    <h2 class="text-3xl lg:text-4xl
                               font-bold text-slate-800 mt-3">

                        ${escapeHTMLPublic(
                            umkm.name || '-'
                        )}

                    </h2>


                    <p class="text-slate-500
                              leading-relaxed mt-5">

                        ${escapeHTMLPublic(
                            umkm.description ||
                            'UMKM unggulan Desa Margamulya.'
                        )}

                    </p>


                    <a
                        href="detail-umkm.html?id=${umkm.id}"
                        class="inline-flex items-center justify-center gap-2 mt-7 w-fit bg-primary hover:bg-green-800 text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                    >
                        Lihat Detail

                        <svg
                            class="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                            />
                        </svg>
                    </a>

                </div>

            </div>
        `;

    } catch (error) {

        console.error(
            'Gagal memuat UMKM unggulan:',
            error
        );

        container.innerHTML = `
            <div class="bg-white rounded-3xl p-10 text-center">

                <p class="text-red-500">
                    Gagal memuat UMKM unggulan.
                </p>

            </div>
        `;

    }
}