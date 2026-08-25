/**
 * =========================================================
 * PENGUMUMAN DESA - SI-DESA MARGAMULYA
 * PUBLIC
 * =========================================================
 */

let semuaPengumuman = [];
let activeFilter = 'Semua';
let currentSearch = '';


/**
 * =========================================================
 * INITIALIZE
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', function () {

    loadPengumumanPublic();
    setupPengumumanFilter();
    setupPengumumanSearch();

});


/**
 * =========================================================
 * LOAD DATA DARI SUPABASE
 * =========================================================
 */

async function loadPengumumanPublic() {

    const featuredSection =
        document.getElementById('featuredSection');

    const regularSection =
        document.getElementById('regularSection');

    if (!featuredSection || !regularSection) {
        console.error(
            'Container pengumuman tidak ditemukan.'
        );
        return;
    }


    try {

        console.log(
            'Memuat pengumuman dari Supabase...'
        );


        const {
            data,
            error
        } = await supabaseClient
            .from('pengumuman')
            .select('*')
            .eq('status', 'published')
            .order('published_at', {
                ascending: false
            });


        if (error) {
            throw error;
        }


        semuaPengumuman = data || [];


        console.log(
            'PENGUMUMAN DARI SUPABASE:',
            semuaPengumuman
        );


        renderPengumuman();


    } catch (error) {

        console.error(
            'Gagal mengambil pengumuman:',
            error
        );


        showPengumumanError();

    }

}


/**
 * =========================================================
 * FILTER
 * =========================================================
 */

function setupPengumumanFilter() {

    const buttons =
        document.querySelectorAll(
            '.filter-btn'
        );


    buttons.forEach(function (button) {

        button.addEventListener(
            'click',
            function () {

                activeFilter =
                    button.dataset.filter || 'Semua';


                updatePengumumanFilterButtons();

                renderPengumuman();

            }
        );

    });

}


/**
 * =========================================================
 * UPDATE TOMBOL FILTER
 * =========================================================
 */

function updatePengumumanFilterButtons() {

    document
        .querySelectorAll('.filter-btn')
        .forEach(function (button) {

            const active =
                button.dataset.filter === activeFilter;


            if (active) {

                button.classList.remove(
                    'bg-slate-50',
                    'text-slate-600',
                    'border',
                    'border-slate-200'
                );

                button.classList.add(
                    'bg-primary',
                    'text-white',
                    'shadow-md',
                    'shadow-primary/20'
                );

            } else {

                button.classList.remove(
                    'bg-primary',
                    'text-white',
                    'shadow-md',
                    'shadow-primary/20'
                );

                button.classList.add(
                    'bg-slate-50',
                    'text-slate-600',
                    'border',
                    'border-slate-200'
                );

            }

        });

}


/**
 * =========================================================
 * SEARCH
 * =========================================================
 */

function setupPengumumanSearch() {

    const searchInput =
        document.getElementById(
            'searchInput'
        );


    if (!searchInput) {
        return;
    }


    searchInput.addEventListener(
        'input',
        function () {

            currentSearch =
                searchInput.value
                    .toLowerCase()
                    .trim();


            renderPengumuman();

        }
    );

}


/**
 * =========================================================
 * RENDER UTAMA
 * =========================================================
 */

/**
 * =========================================================
 * RENDER UTAMA
 * =========================================================
 */

function renderPengumuman() {

    const featuredSection =
        document.getElementById(
            'featuredSection'
        );

    const regularSection =
        document.getElementById(
            'regularSection'
        );

    const emptyState =
        document.getElementById(
            'emptyState'
        );


    if (
        !featuredSection ||
        !regularSection
    ) {
        return;
    }


    /**
     * =====================================================
     * FILTER DATA
     * =====================================================
     */

    let hasil =
        semuaPengumuman.filter(
            function (pengumuman) {

                /**
                 * -----------------------------------------
                 * FILTER KATEGORI
                 * -----------------------------------------
                 *
                 * "Penting" BUKAN category.
                 *
                 * Pengumuman penting ditentukan dari:
                 *
                 * is_important = true
                 *
                 * Sedangkan category tetap:
                 *
                 * Kegiatan
                 * Pemerintahan
                 * Masyarakat
                 */

                let cocokKategori = true;


                if (activeFilter === 'Penting') {

                    cocokKategori =
                        pengumuman.is_important === true;

                }

                else if (activeFilter !== 'Semua') {

                    cocokKategori =
                        String(
                            pengumuman.category || ''
                        )
                        .trim()
                        .toLowerCase()
                        ===
                        String(
                            activeFilter
                        )
                        .trim()
                        .toLowerCase();

                }


                /**
                 * -----------------------------------------
                 * FILTER PENCARIAN
                 * -----------------------------------------
                 */

                const keyword =
                    currentSearch;


                const cocokSearch =
                    keyword === '' ||

                    String(
                        pengumuman.title || ''
                    )
                    .toLowerCase()
                    .includes(keyword) ||

                    String(
                        pengumuman.excerpt || ''
                    )
                    .toLowerCase()
                    .includes(keyword) ||

                    String(
                        pengumuman.category || ''
                    )
                    .toLowerCase()
                    .includes(keyword);


                return (
                    cocokKategori &&
                    cocokSearch
                );

            }
        );


    console.log(
        'FILTER AKTIF:',
        activeFilter
    );

    console.log(
        'HASIL FILTER:',
        hasil
    );


    /**
     * =====================================================
     * TIDAK ADA DATA
     * =====================================================
     */

    if (hasil.length === 0) {

        featuredSection.innerHTML = '';
        regularSection.innerHTML = '';


        featuredSection.classList.add(
            'hidden'
        );

        regularSection.classList.add(
            'hidden'
        );


        if (emptyState) {

            emptyState.classList.remove(
                'hidden'
            );

            emptyState.classList.add(
                'flex'
            );

        }


        return;

    }


    /**
     * =====================================================
     * ADA DATA
     * =====================================================
     */

    if (emptyState) {

        emptyState.classList.add(
            'hidden'
        );

        emptyState.classList.remove(
            'flex'
        );

    }


    /**
     * =====================================================
     * PENGUMUMAN PRIORITAS
     * =====================================================
     *
     * Aturan:
     *
     * 1. Filter "Semua"
     *    → tampilkan pengumuman penting terbaru
     *
     * 2. Filter "Penting"
     *    → tampilkan pengumuman penting terbaru
     *
     * 3. Filter kategori biasa
     *    → jangan tampilkan sebagai featured,
     *      tetapi tetap tampil sebagai data biasa
     *
     * 4. Saat search aktif
     *    → featured tidak ditampilkan
     */

    let dataPrioritas = [];


    if (
        (
            activeFilter === 'Semua' ||
            activeFilter === 'Penting'
        ) &&
        currentSearch === ''
    ) {

        dataPrioritas =
            hasil.filter(
                function (item) {

                    return item.is_important === true;

                }
            );

    }


    /**
     * Ambil satu pengumuman penting terbaru
     */

    const prioritas =
        dataPrioritas.length > 0
            ? dataPrioritas[0]
            : null;


    /**
     * =====================================================
     * RENDER PRIORITAS
     * =====================================================
     */

    if (prioritas) {

        featuredSection.classList.remove(
            'hidden'
        );


        featuredSection.innerHTML =
            createFeaturedPengumuman(
                prioritas
            );

    } else {

        featuredSection.innerHTML = '';

        featuredSection.classList.add(
            'hidden'
        );

    }


    /**
     * =====================================================
     * DATA REGULER
     * =====================================================
     *
     * Kalau filter = Penting:
     * pengumuman penting sudah ditampilkan
     * sebagai featured, jadi tidak perlu muncul
     * lagi di daftar bawah.
     *
     * Kalau filter = Kegiatan:
     * pengumuman penting TETAP masuk daftar Kegiatan.
     *
     * Kalau filter = Pemerintahan/Masyarakat:
     * tampil normal.
     */

    let regularData =
        hasil.filter(
            function (item) {

                if (!prioritas) {

                    return true;

                }


                return item.id !== prioritas.id;

            }
        );


    /**
     * =====================================================
     * RENDER REGULER
     * =====================================================
     */

    regularSection.classList.remove(
        'hidden'
    );


    regularSection.innerHTML =
        createRegularPengumumanList(
            regularData
        );

}


/**
 * =========================================================
 * FEATURED / PENTING
 * =========================================================
 */

function createFeaturedPengumuman(
    pengumuman
) {

    const tanggal =
        formatTanggal(
            pengumuman.published_at ||
            pengumuman.created_at
        );


    return `

        <div class="mb-12">

            <div class="flex items-center gap-3 mb-6">

                <div class="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-6 w-6 animate-pulse"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        stroke-width="2">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9">
                        </path>

                    </svg>

                </div>

                <h2 class="text-2xl font-bold text-slate-800">
                    Pengumuman Prioritas
                </h2>

            </div>


            <div
                class="news-card bg-gradient-to-br from-rose-500 to-rose-700 rounded-[2rem] overflow-hidden shadow-xl shadow-rose-200/50 p-1 relative"
                data-category="${escapeHTML(pengumuman.category)}">

                <div
                    class="absolute inset-0 opacity-10 pointer-events-none"
                    style="background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, white 10px, white 20px);">
                </div>


                <div class="bg-white rounded-[1.85rem] p-8 lg:p-10 relative z-10">

                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">

                        <span class="inline-flex items-center gap-2 bg-rose-100 text-rose-700 text-sm font-bold px-4 py-2 rounded-lg uppercase tracking-wider self-start">

                            <span class="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>

                            Penting

                        </span>


                        <div class="flex items-center gap-2 text-sm text-slate-500 font-medium">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-5 w-5 text-slate-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">

                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z">
                                </path>

                            </svg>

                            ${tanggal}

                        </div>

                    </div>


                    <h3 class="news-title text-2xl lg:text-3xl font-extrabold text-slate-800 leading-tight mb-4">

                        ${escapeHTML(
                            pengumuman.title ||
                            'Tanpa Judul'
                        )}

                    </h3>


                    <p class="news-desc text-slate-600 text-lg leading-relaxed mb-8 max-w-4xl">

                        ${escapeHTML(
                            pengumuman.excerpt ||
                            'Tidak ada ringkasan pengumuman.'
                        )}

                    </p>


                    <div>

                        <a
                            href="detail-pengumuman.html?id=${encodeURIComponent(pengumuman.id)}"
                            class="inline-flex items-center gap-2 bg-rose-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-rose-700 transition-all shadow-lg shadow-rose-600/30 hover:-translate-y-0.5">

                            Lihat Detail Pengumuman

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-5 w-5"
                                viewBox="0 0 20 20"
                                fill="currentColor">

                                <path
                                    fill-rule="evenodd"
                                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                                    clip-rule="evenodd">
                                </path>

                            </svg>

                        </a>

                    </div>

                </div>

            </div>

        </div>

    `;

}


/**
 * =========================================================
 * REGULAR LIST
 * =========================================================
 */

function createRegularPengumumanList(
    data
) {

    if (!data || data.length === 0) {

        return `
            <div class="text-center py-10 text-slate-400">
                Belum ada pengumuman lainnya.
            </div>
        `;

    }


    return `

        <div class="mb-16">

            <div class="flex justify-between items-end mb-8">

                <h2 class="text-2xl font-bold text-slate-800">
                    Semua Pengumuman
                </h2>

            </div>


            <div class="space-y-6">

                ${data.map(
                    function (pengumuman) {

                        return createRegularPengumuman(
                            pengumuman
                        );

                    }
                ).join('')}

            </div>

        </div>

    `;

}


/**
 * =========================================================
 * REGULAR ITEM
 * =========================================================
 */

function createRegularPengumuman(
    pengumuman
) {

    const tanggal =
        formatTanggal(
            pengumuman.published_at ||
            pengumuman.created_at
        );


    const category =
        String(
            pengumuman.category || ''
        ).trim();


    let iconBackground =
        'bg-green-50';

    let iconColor =
        'text-primary';


    if (category === 'Kegiatan') {

        iconBackground =
            'bg-blue-50';

        iconColor =
            'text-blue-600';

    }

    else if (category === 'Masyarakat') {

        iconBackground =
            'bg-amber-50';

        iconColor =
            'text-amber-600';

    }

    else if (category === 'Pemerintahan') {

        iconBackground =
            'bg-green-50';

        iconColor =
            'text-primary';

    }

    else if (category === 'Penting') {

        iconBackground =
            'bg-rose-50';

        iconColor =
            'text-rose-600';

    }


    return `

        <div
            class="news-card bg-white rounded-2xl p-6 md:p-8 border border-slate-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex flex-col md:flex-row gap-6 group"
            data-category="${escapeHTML(category)}">


            <!-- ICON -->

            <div
                class="w-16 h-16 shrink-0 rounded-2xl ${iconBackground} ${iconColor} flex items-center justify-center">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-8 w-8"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">

                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2v12a2 2 0 002 2z">
                    </path>

                </svg>

            </div>


            <!-- CONTENT -->

            <div class="flex-grow">

                <div class="flex flex-wrap items-center gap-3 mb-2">

                    <span class="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-md">

                        ${escapeHTML(
                            category || 'Pengumuman'
                        )}

                    </span>


                    <span class="text-sm text-slate-500 font-medium">

                        ${tanggal}

                    </span>

                </div>


                <h3
                    class="news-title text-xl font-bold text-slate-800 leading-snug mb-3 group-hover:text-primary transition-colors">

                    ${escapeHTML(
                        pengumuman.title ||
                        'Tanpa Judul'
                    )}

                </h3>


                <p
                    class="news-desc text-slate-600 leading-relaxed mb-4">

                    ${escapeHTML(
                        pengumuman.excerpt ||
                        'Tidak ada ringkasan pengumuman.'
                    )}

                </p>


                <a
                    href="detail-pengumuman.html?id=${encodeURIComponent(pengumuman.id)}"
                    class="inline-flex items-center text-primary font-bold text-sm hover:text-green-800 transition-colors">

                    Baca Detail Pengumuman →

                </a>

            </div>

        </div>

    `;

}


/**
 * =========================================================
 * FORMAT TANGGAL
 * =========================================================
 */

function formatTanggal(tanggal) {

    if (!tanggal) {
        return '-';
    }


    const date =
        new Date(tanggal);


    if (isNaN(date.getTime())) {
        return '-';
    }


    return date.toLocaleDateString(
        'id-ID',
        {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        }
    );

}


/**
 * =========================================================
 * ESCAPE HTML
 * =========================================================
 */

function escapeHTML(text) {

    const div =
        document.createElement('div');


    div.textContent =
        text == null
            ? ''
            : String(text);


    return div.innerHTML;

}


/**
 * =========================================================
 * ERROR
 * =========================================================
 */

function showPengumumanError() {

    const featuredSection =
        document.getElementById(
            'featuredSection'
        );

    const regularSection =
        document.getElementById(
            'regularSection'
        );


    if (featuredSection) {

        featuredSection.classList.remove(
            'hidden'
        );

        featuredSection.innerHTML = `

            <div class="bg-red-50 border border-red-100 rounded-2xl p-6 text-red-600">

                Gagal memuat pengumuman desa.

            </div>

        `;

    }


    if (regularSection) {

        regularSection.innerHTML = '';

    }

}