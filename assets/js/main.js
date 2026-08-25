// File Javascript Utama - Vanilla JS
// ============================================
// SUPABASE CONFIGURATION
// ============================================


document.addEventListener('DOMContentLoaded', () => {
   
    
    loadAgendaTerdekat();
    loadUMKMBeranda();
    loadGaleriBeranda();
    loadPengumumanBeranda();
    
    // 1. Mobile Menu Toggle
const btnMobileMenu = document.getElementById('btn-mobile-menu');
const mobileMenu = document.getElementById('mobile-menu');

if (btnMobileMenu && mobileMenu) {

    const iconMenu = btnMobileMenu.querySelector('.icon-menu');
    const iconClose = btnMobileMenu.querySelector('.icon-close');

    btnMobileMenu.addEventListener('click', () => {

        const isHidden = mobileMenu.classList.contains('hidden');

        if (isHidden) {
            mobileMenu.classList.remove('hidden');

            if (iconMenu) {
                iconMenu.classList.add('hidden');
            }

            if (iconClose) {
                iconClose.classList.remove('hidden');
            }

        } else {
            mobileMenu.classList.add('hidden');

            if (iconMenu) {
                iconMenu.classList.remove('hidden');
            }

            if (iconClose) {
                iconClose.classList.add('hidden');
            }
        }

    });

    // Tutup menu setelah memilih halaman
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');

            if (iconMenu) {
                iconMenu.classList.remove('hidden');
            }

            if (iconClose) {
                iconClose.classList.add('hidden');
            }
        });
    });
}

    // 2. Navbar Scroll Effect
    // Membuat background navbar solid ketika di-scroll
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
            navbar.classList.remove('bg-white');
        } else {
            navbar.classList.add('bg-white');
            navbar.classList.remove('shadow-md', 'bg-white/95', 'backdrop-blur-sm');
        }
    });

    // 3. Init Filter & Search Global (Berita, Pengumuman, dll)
    // 3. Init Filter & Search Global
    if (window.location.pathname.includes('informasi.html')) {

        // Filter khusus halaman berita
        initBeritaPage();
    
    } else if (
        !window.location.pathname.includes('agenda.html') &&
        !window.location.pathname.includes('pengumuman.html') &&
        !window.location.pathname.includes('galeri.html')
    ) {
    
        // Filter global untuk halaman lain
        // Jangan jalankan di:
        // - agenda.html
        // - pengumuman.html
        // - galeri.html
        //
        // Karena halaman tersebut
        // memiliki sistem filter sendiri.
    
        initFilterSearch();
    
    }

    // 4. Init Share Buttons
    initShareButtons();

    
    // 5. Load berita hanya di halaman Beranda
    const isHomePage =
    window.location.pathname.endsWith('index.html') ||
    window.location.pathname.endsWith('/') ||
    !window.location.pathname.includes('/pages/');

    if (isHomePage) {
    loadBerita();
    }
});

function initFilterSearch() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    const newsCards = document.querySelectorAll('.news-card'); // Digunakan sebagai selector generik card
    const featuredSection = document.getElementById('featuredSection');
    const regularSection = document.getElementById('regularSection');
    const emptyState = document.getElementById('emptyState');
    const resetFilterBtn = document.getElementById('resetFilterBtn');
    const paginationSection = document.getElementById('paginationSection');

    // Jika halaman tidak memiliki filter/search atau card, jangan jalankan lebih lanjut
    if (filterBtns.length === 0 && !searchInput && newsCards.length === 0) {
        return;
    }

    // Data JavaScript dari elemen HTML yang sudah ada
    const newsData = Array.from(newsCards).map(card => {
        const titleEl = card.querySelector('.news-title');
        const descEl = card.querySelector('.news-desc');
        return {
            element: card,
            category: card.getAttribute('data-category') || '',
            title: titleEl ? titleEl.innerText.toLowerCase() : '',
            desc: descEl ? descEl.innerText.toLowerCase() : ''
        };
    });

    let currentFilter = 'Semua';
    let currentSearch = '';

    function filterData() {
        let visibleCount = 0;
        let featuredVisible = 0;
        let regularVisible = 0;

        newsData.forEach(news => {
            const dbCategory = (news.category || '').trim().toLowerCase();
            const filterCategory = (currentFilter || '').trim().toLowerCase();
            const matchCategory = currentFilter === 'Semua' || dbCategory === filterCategory;
            
            const titleSafe = (news.title || '').toLowerCase();
            const descSafe = (news.desc || '').toLowerCase();
            const searchSafe = (currentSearch || '').trim().toLowerCase();
            
            const matchSearch = searchSafe === '' || titleSafe.includes(searchSafe) || descSafe.includes(searchSafe);

            if (matchCategory && matchSearch) {
                news.element.style.display = '';
                visibleCount++;
                if (featuredSection && news.element.closest('#featuredSection')) {
                    featuredVisible++;
                } else if (regularSection && news.element.closest('#regularSection')) {
                    regularVisible++;
                }
            } else {
                news.element.style.display = 'none';
            }
        });

        // Toggle visibility dari section agar judul section juga tersembunyi jika kosong
        if (featuredSection) {
            featuredSection.style.display = featuredVisible > 0 ? '' : 'none';
        }
        if (regularSection) {
            regularSection.style.display = regularVisible > 0 ? '' : 'none';
        }

        // Toggle empty state dan pagination
        if (visibleCount === 0) {
            if (emptyState) {
                emptyState.classList.remove('hidden');
                emptyState.classList.add('flex');
            }
            if (paginationSection) paginationSection.style.display = 'none';
        } else {
            if (emptyState) {
                emptyState.classList.add('hidden');
                emptyState.classList.remove('flex');
            }
            if (paginationSection) paginationSection.style.display = '';
        }
    }

    // Event Listeners for Filters using Event Delegation
    const filterContainer = document.querySelector('.flex.flex-wrap.justify-center.gap-2') || document.body;
    filterContainer.addEventListener('click', (e) => {
        const target = e.target.closest('.filter-btn');
        if (!target) return;
        
        // Reset class untuk semua tombol menjadi inactive
        filterBtns.forEach(b => {
            b.classList.remove('bg-primary', 'text-white', 'shadow-md', 'shadow-primary/20');
            b.classList.add('bg-slate-50', 'text-slate-600', 'hover:bg-green-50', 'hover:text-primary', 'border', 'border-slate-200', 'hover:border-primary/30');
        });
        
        // Set class untuk tombol yang di-klik menjadi active
        target.classList.remove('bg-slate-50', 'text-slate-600', 'hover:bg-green-50', 'hover:text-primary', 'border', 'border-slate-200', 'hover:border-primary/30');
        target.classList.add('bg-primary', 'text-white', 'shadow-md', 'shadow-primary/20');

        currentFilter = target.getAttribute('data-filter');
        filterData();
    });

    // Event Listener for Search
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            filterData();
        });
    }

    // Event Listener for Reset Button
    if (resetFilterBtn) {
        resetFilterBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            currentSearch = '';
            
            const btnSemua = document.querySelector('.filter-btn[data-filter="Semua"]');
            if(btnSemua) btnSemua.click();
        });
    }
}

function initShareButtons() {
    const btnShareWa = document.querySelectorAll('.share-wa');
    const btnShareLink = document.querySelectorAll('.share-link');

    btnShareWa.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            const title = encodeURIComponent(document.title);
            window.open(`https://api.whatsapp.com/send?text=${title}%20${url}`, '_blank');
        });
    });

    btnShareLink.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const url = window.location.href;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(url).then(() => {
                    alert('Tautan berhasil disalin!');
                }).catch(() => {
                    alert('Gagal menyalin tautan.');
                });
            } else {
                const textArea = document.createElement("textarea");
                textArea.value = url;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    alert('Tautan berhasil disalin!');
                } catch (err) {
                    alert('Gagal menyalin tautan.');
                }
                document.body.removeChild(textArea);
            }
        });
    });
}
// ======================================
// DYNAMIC BERITA PAGE (informasi.html)
// ======================================
// ======================================
// DYNAMIC BERITA PAGE - informasi.html
// ======================================

async function initBeritaPage() {

    // ======================================
    // ELEMENT HALAMAN
    // ======================================

    const gridContainer =
        document.querySelector('#regularSection .grid');

    const featuredContainer =
        document.getElementById('featuredSection');

    const filterContainer =
        document.getElementById('filterButtons');

    const emptyState =
        document.getElementById('emptyState');

    const searchInput =
        document.getElementById('searchInput');

    const paginationSection =
        document.getElementById('paginationSection');


    // ======================================
    // CEK CONTAINER
    // ======================================

    if (!gridContainer) {

        console.log(
            'HALAMAN BERITA TIDAK DITEMUKAN'
        );

        return;

    }


    console.log(
        'BERITA PUBLIC: INIT BERITA PAGE'
    );


    // ======================================
    // KONFIGURASI PAGINATION
    // ======================================

    const ITEMS_PER_PAGE = 7;


    // ======================================
    // DATA
    // ======================================

    let allBeritaData = [];


    // ======================================
    // FILTER
    // ======================================

    let currentFilter = 'Semua';


    // ======================================
    // SEARCH
    // ======================================

    let currentSearch = '';


    // ======================================
    // HALAMAN AKTIF
    // ======================================

    let currentPage = 1;


    // ======================================
    // LOADING
    // ======================================

    gridContainer.innerHTML = `

        <div
            class="col-span-full py-10
                   flex justify-center
                   items-center">

            <svg
                class="animate-spin h-10 w-10 text-primary"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24">

                <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10">
                </circle>

                <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>

            </svg>

        </div>

    `;


    // ======================================
    // AMBIL DATA DARI SUPABASE
    // ======================================

    try {

        console.log(
            'MENGAMBIL DATA BERITA...'
        );


        const {
            data,
            error
        } = await supabaseClient

            .from('berita')

            .select('*')

            .order(
                'published_at',
                {
                    ascending: false
                }
            );


        // ==================================
        // ERROR
        // ==================================

        if (error) {

            throw error;

        }


        // ==================================
        // SIMPAN DATA
        // ==================================

        allBeritaData =
            Array.isArray(data)
                ? data
                : [];


        console.log(
            'JUMLAH BERITA DARI SUPABASE:',
            allBeritaData.length
        );


        console.log(
            'DATA BERITA:',
            allBeritaData
        );


        // ==================================
        // RENDER
        // ==================================

        renderBerita();


    } catch (error) {

        console.error(
            'GAGAL MEMUAT BERITA:',
            error
        );


        gridContainer.innerHTML = `

            <div
                class="col-span-full
                       bg-red-50
                       border border-red-100
                       rounded-2xl
                       p-6
                       text-center">

                <p class="text-red-600 font-semibold">

                    Gagal memuat berita desa.

                </p>

                <p class="text-sm text-red-500 mt-2">

                    ${escapeHTML(
                        error.message ||
                        'Terjadi kesalahan pada server.'
                    )}

                </p>

            </div>

        `;


        if (featuredContainer) {

            featuredContainer.style.display =
                'none';

        }


        if (paginationSection) {

            paginationSection.style.display =
                'none';

        }

    }


    // ======================================
    // FILTER KATEGORI
    // ======================================

    if (filterContainer) {

        filterContainer.addEventListener(
            'click',
            function (event) {

                const button =
                    event.target.closest(
                        '.filter-btn'
                    );


                if (!button) {

                    return;

                }


                // ------------------------------
                // HAPUS STATUS AKTIF
                // ------------------------------

                filterContainer
                    .querySelectorAll(
                        '.filter-btn'
                    )
                    .forEach(
                        function (btn) {

                            btn.classList.remove(
                                'bg-primary',
                                'text-white',
                                'shadow-md',
                                'shadow-primary/20'
                            );


                            btn.classList.add(
                                'bg-slate-50',
                                'text-slate-600',
                                'border',
                                'border-slate-200'
                            );

                        }
                    );


                // ------------------------------
                // AKTIFKAN BUTTON
                // ------------------------------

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


                // ------------------------------
                // SIMPAN FILTER
                // ------------------------------

                currentFilter =
                    button.getAttribute(
                        'data-filter'
                    ) || 'Semua';


                // ------------------------------
                // KEMBALI KE HALAMAN 1
                // ------------------------------

                currentPage = 1;


                console.log(
                    'FILTER:',
                    currentFilter
                );


                renderBerita();

            }
        );

    }


    // ======================================
    // SEARCH
    // ======================================

    if (searchInput) {

        searchInput.addEventListener(
            'input',
            function (event) {

                currentSearch =
                    event.target.value
                        .toLowerCase()
                        .trim();


                // Kembali ke halaman pertama
                currentPage = 1;


                renderBerita();

            }
        );

    }


    // ======================================
    // RESET FILTER
    // ======================================

    const resetFilterBtn =
        document.getElementById(
            'resetFilterBtn'
        );


    if (resetFilterBtn) {

        resetFilterBtn.addEventListener(
            'click',
            function () {

                if (searchInput) {

                    searchInput.value = '';

                }


                currentSearch = '';

                currentFilter = 'Semua';

                currentPage = 1;


                const semuaButton =
                    filterContainer
                        ? filterContainer.querySelector(
                            '.filter-btn[data-filter="Semua"]'
                        )
                        : null;


                if (semuaButton) {

                    semuaButton.click();

                } else {

                    renderBerita();

                }

            }
        );

    }


    // ======================================
    // FUNGSI RENDER BERITA
    // ======================================

    function renderBerita() {

        console.log(
            '=============================='
        );

        console.log(
            'RENDER BERITA'
        );

        console.log(
            'Halaman:',
            currentPage
        );

        console.log(
            'Filter:',
            currentFilter
        );

        console.log(
            'Search:',
            currentSearch
        );


        // ==================================
        // FILTER KATEGORI + SEARCH
        // ==================================

        let hasilFilter =
            allBeritaData.filter(
                function (berita) {

                    // --------------------------
                    // KATEGORI
                    // --------------------------

                    const kategoriBerita =
                        String(
                            berita.category || ''
                        )
                            .trim()
                            .toLowerCase();


                    const kategoriFilter =
                        String(
                            currentFilter || ''
                        )
                            .trim()
                            .toLowerCase();


                    const cocokKategori =
                        currentFilter === 'Semua' ||
                        kategoriBerita ===
                        kategoriFilter;


                    // --------------------------
                    // SEARCH
                    // --------------------------

                    const keyword =
                        String(
                            currentSearch || ''
                        )
                            .trim()
                            .toLowerCase();


                    const judul =
                        String(
                            berita.title || ''
                        )
                            .toLowerCase();


                    const excerpt =
                        String(
                            berita.excerpt || ''
                        )
                            .toLowerCase();


                    const content =
                        String(
                            berita.content || ''
                        )
                            .toLowerCase();


                    const cocokSearch =
                        keyword === '' ||

                        judul.includes(
                            keyword
                        ) ||

                        excerpt.includes(
                            keyword
                        ) ||

                        content.includes(
                            keyword
                        );


                    return (
                        cocokKategori &&
                        cocokSearch
                    );

                }
            );


        console.log(
            'JUMLAH HASIL FILTER:',
            hasilFilter.length
        );


        // ==================================
        // TOTAL HALAMAN
        // ==================================

        const totalPages =
            Math.ceil(
                hasilFilter.length /
                ITEMS_PER_PAGE
            );


        console.log(
            'TOTAL HALAMAN:',
            totalPages
        );


        // ==================================
        // KOREKSI HALAMAN
        // ==================================

        if (
            totalPages > 0 &&
            currentPage > totalPages
        ) {

            currentPage =
                totalPages;

        }


        if (
            currentPage < 1
        ) {

            currentPage = 1;

        }


        // ==================================
        // TIDAK ADA BERITA
        // ==================================

        if (
            hasilFilter.length === 0
        ) {

            gridContainer.innerHTML = '';


            if (featuredContainer) {

                featuredContainer.style.display =
                    'none';

                featuredContainer.innerHTML =
                    '';

            }


            if (paginationSection) {

                paginationSection.style.display =
                    'none';

                paginationSection.innerHTML =
                    '';

            }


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


        // ==================================
        // SEMBUNYIKAN EMPTY STATE
        // ==================================

        if (emptyState) {

            emptyState.classList.add(
                'hidden'
            );

            emptyState.classList.remove(
                'flex'
            );

        }


        // ==================================
        // AMBIL DATA HALAMAN
        // ==================================

        const startIndex =
            (
                currentPage - 1
            ) *
            ITEMS_PER_PAGE;


        const endIndex =
            startIndex +
            ITEMS_PER_PAGE;


        const pageData =
            hasilFilter.slice(
                startIndex,
                endIndex
            );


        console.log(
            'DATA HALAMAN:',
            pageData.length
        );


        console.log(
            'INDEX:',
            startIndex,
            '-',
            endIndex
        );


        // ==================================
        // BERITA SOROTAN
        // ==================================

        const tampilkanSorotan =
            currentPage === 1 &&
            currentFilter === 'Semua' &&
            currentSearch === '';


        let gridData =
            pageData;


        if (
            tampilkanSorotan &&
            pageData.length > 0
        ) {

            const beritaSorotan =
                pageData[0];


            // Sisa berita
            gridData =
                pageData.slice(1);


            // ------------------------------
            // TAMPILKAN SECTION SOROTAN
            // ------------------------------

            if (featuredContainer) {

                featuredContainer.style.display =
                    '';


                featuredContainer.innerHTML = `

                    <div
                        class="flex items-center gap-3 mb-6">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-6 w-6 text-accent"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            stroke-width="2">

                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="M11.049 2.927c.3-.921 1.603-.921 1.898 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                            />

                        </svg>

                        <h2
                            class="text-2xl font-bold text-slate-800">

                            Berita Sorotan

                        </h2>

                    </div>


                    <div
                        class="news-card
                               bg-white
                               rounded-[2rem]
                               overflow-hidden
                               shadow-xl
                               shadow-slate-200/50
                               border
                               border-slate-100
                               group
                               flex
                               flex-col
                               lg:flex-row"
                        data-category="${escapeHTML(
                            beritaSorotan.category || ''
                        )}"
                    >


                        <!-- GAMBAR -->

                        <div
                            class="lg:w-1/2
                                   relative
                                   overflow-hidden
                                   h-72
                                   lg:h-auto">

                            <img
                                src="${escapeHTML(
                                    getBeritaImage(
                                        beritaSorotan,
                                        'featured'
                                    )
                                )}"
                                class="w-full h-full
                                       object-cover
                                       transform
                                       group-hover:scale-105
                                       transition-transform
                                       duration-700"
                                alt="${escapeHTML(
                                    beritaSorotan.title ||
                                    'Berita Desa'
                                )}"
                            >


                            <div
                                class="absolute
                                       top-4
                                       left-4
                                       bg-primary
                                       text-white
                                       text-xs
                                       font-bold
                                       px-4
                                       py-2
                                       rounded-lg
                                       shadow-md
                                       uppercase
                                       tracking-wider">

                                ${escapeHTML(
                                    beritaSorotan.category ||
                                    'Berita'
                                )}

                            </div>

                        </div>


                        <!-- ISI -->

                        <div
                            class="lg:w-1/2
                                   p-8
                                   lg:p-12
                                   flex
                                   flex-col
                                   justify-center">


                            <!-- TANGGAL -->

                            <div
                                class="flex
                                       items-center
                                       gap-2
                                       text-sm
                                       text-slate-500
                                       font-medium
                                       mb-4">

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    class="h-4 w-4"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">

                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                    />

                                </svg>


                                ${formatTanggal(
                                    beritaSorotan.published_at ||
                                    beritaSorotan.created_at
                                )}

                            </div>


                            <!-- JUDUL -->

                            <h3
                                class="news-title
                                       text-2xl
                                       lg:text-3xl
                                       font-bold
                                       text-slate-800
                                       leading-tight
                                       mb-4
                                       group-hover:text-primary
                                       transition-colors">

                                ${escapeHTML(
                                    beritaSorotan.title ||
                                    'Tanpa Judul'
                                )}

                            </h3>


                            <!-- DESKRIPSI -->

                            <p
                                class="news-desc
                                       text-slate-600
                                       leading-relaxed
                                       mb-8
                                       line-clamp-3">

                                ${escapeHTML(
                                    beritaSorotan.excerpt ||
                                    ''
                                )}

                            </p>


                            <!-- BUTTON -->

                            <div>

                                <a
                                    href="detail-berita.html?slug=${encodeURIComponent(
                                        beritaSorotan.slug || ''
                                    )}"
                                    class="inline-flex
                                           items-center
                                           gap-2
                                           bg-primary
                                           text-white
                                           px-8
                                           py-3.5
                                           rounded-xl
                                           font-semibold
                                           hover:bg-green-800
                                           transition-all
                                           shadow-lg
                                           shadow-primary/30
                                           hover:-translate-y-0.5">

                                    Baca Selengkapnya

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="h-5 w-5"
                                        viewBox="0 0 20 20"
                                        fill="currentColor">

                                        <path
                                            fill-rule="evenodd"
                                            d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                                            clip-rule="evenodd"
                                        />

                                    </svg>

                                </a>

                            </div>

                        </div>

                    </div>

                `;

            }

        } else {

            // ==================================
            // BUKAN HALAMAN SOROTAN
            // ==================================

            if (featuredContainer) {

                featuredContainer.style.display =
                    'none';

                featuredContainer.innerHTML =
                    '';

            }

        }


        // ==================================
        // RENDER CARD BERITA
        // ==================================

        let html = '';


        pageData.forEach(
            function (berita, index) {

                // Pada halaman 1 mode Semua,
                // berita pertama sudah masuk sorotan.
                if (
                    tampilkanSorotan &&
                    index === 0
                ) {

                    return;

                }


                // ------------------------------
                // WARNA KATEGORI
                // ------------------------------

                let catColor =
                    'bg-primary text-white';


                const kategori =
                    String(
                        berita.category || ''
                    ).trim();


                if (
                    kategori === 'UMKM'
                ) {

                    catColor =
                        'bg-amber-600 text-white';

                } else if (
                    kategori === 'Pendidikan'
                ) {

                    catColor =
                        'bg-blue-600 text-white';

                } else if (
                    kategori === 'Masyarakat'
                ) {

                    catColor =
                        'bg-rose-600 text-white';

                } else if (
                    kategori === 'Kegiatan Desa'
                ) {

                    catColor =
                        'bg-green-600 text-white';

                } else if (
                    kategori === 'Pemerintahan'
                ) {

                    catColor =
                        'bg-emerald-600 text-white';

                }


                html += `

                    <div
                        class="news-card
                               bg-white
                               rounded-2xl
                               p-5
                               border
                               border-slate-100
                               shadow-md
                               hover:shadow-xl
                               hover:shadow-slate-200/50
                               transition-all
                               duration-300
                               hover:-translate-y-1
                               cursor-pointer
                               flex
                               flex-col
                               h-full"
                        data-category="${escapeHTML(
                            berita.category || ''
                        )}"
                    >


                        <!-- GAMBAR -->

                        <div
                            class="relative
                                   overflow-hidden
                                   rounded-xl
                                   h-48
                                   mb-5">

                            <img
                                src="${escapeHTML(
                                    getBeritaImage(
                                        berita,
                                        'card'
                                    )
                                )}"
                                alt="${escapeHTML(
                                    berita.title ||
                                    'Berita Desa'
                                )}"
                                class="w-full
                                       h-full
                                       object-cover
                                       transform
                                       group-hover:scale-105
                                       transition-transform
                                       duration-500"
                            >


                            <!-- KATEGORI -->

                            <span
                                class="absolute
                                       top-3
                                       left-3
                                       backdrop-blur
                                       ${catColor}
                                       text-xs
                                       font-bold
                                       px-3
                                       py-1
                                       rounded-md
                                       shadow-sm">

                                ${escapeHTML(
                                    berita.category ||
                                    'Berita'
                                )}

                            </span>

                        </div>


                        <!-- TANGGAL -->

                        <div
                            class="flex
                                   items-center
                                   gap-2
                                   text-xs
                                   text-slate-400
                                   font-medium
                                   mb-3">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-4 w-4"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">

                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                />

                            </svg>


                            ${formatTanggal(
                                berita.published_at ||
                                berita.created_at
                            )}

                        </div>


                        <!-- JUDUL -->

                        <h3
                            class="news-title
                                   text-xl
                                   font-bold
                                   text-slate-800
                                   leading-snug
                                   hover:text-primary
                                   transition-colors
                                   mb-3">

                            ${escapeHTML(
                                berita.title ||
                                'Tanpa Judul'
                            )}

                        </h3>


                        <!-- EXCERPT -->

                        <p
                            class="news-desc
                                   text-sm
                                   text-slate-500
                                   line-clamp-3
                                   mb-6
                                   flex-grow">

                            ${escapeHTML(
                                berita.excerpt ||
                                ''
                            )}

                        </p>


                        <!-- DETAIL -->

                        <a
                            href="detail-berita.html?slug=${encodeURIComponent(
                                berita.slug || ''
                            )}"
                            class="inline-flex
                                   items-center
                                   text-primary
                                   font-bold
                                   text-sm
                                   hover:text-green-800
                                   transition-colors
                                   mt-auto">

                            Baca Selengkapnya &rarr;

                        </a>

                    </div>

                `;

            }
        );


        // ==================================
        // MASUKKAN KE GRID
        // ==================================

        gridContainer.innerHTML =
            html;


        // ==================================
        // PAGINATION
        // ==================================

        renderPagination(
            hasilFilter.length,
            totalPages
        );

    }


    // ======================================
    // FUNGSI PAGINATION
    // ======================================

    function renderPagination(
        totalItems,
        totalPages
    ) {

        if (!paginationSection) {

            console.warn(
                'paginationSection tidak ditemukan.'
            );

            return;

        }


        // ==================================
        // HANYA SATU HALAMAN
        // ==================================

        if (
            totalPages <= 1
        ) {

            paginationSection.style.display =
                'none';

            paginationSection.innerHTML =
                '';

            return;

        }


        // ==================================
        // TAMPILKAN PAGINATION
        // ==================================

        paginationSection.style.display =
            'flex';


        paginationSection.classList.add(
            'flex',
            'justify-center',
            'items-center'
        );


        // ==================================
        // TOMBOL SEBELUMNYA
        // ==================================

        let html = `

            <div
                class="flex
                       flex-wrap
                       items-center
                       justify-center
                       gap-2">

        `;


        if (
            currentPage > 1
        ) {

            html += `

                <button
                    type="button"
                    class="pagination-btn
                           inline-flex
                           items-center
                           justify-center
                           px-4
                           py-2
                           rounded-lg
                           border
                           border-slate-200
                           bg-white
                           text-slate-600
                           text-sm
                           font-semibold
                           hover:bg-green-50
                           hover:text-primary
                           hover:border-primary/30
                           transition-colors"
                    data-page="${currentPage - 1}">

                    &laquo; Sebelumnya

                </button>

            `;

        } else {

            html += `

                <button
                    type="button"
                    disabled
                    class="inline-flex
                           items-center
                           justify-center
                           px-4
                           py-2
                           rounded-lg
                           border
                           border-slate-200
                           bg-slate-50
                           text-slate-300
                           text-sm
                           font-semibold
                           cursor-not-allowed">

                    &laquo; Sebelumnya

                </button>

            `;

        }


        // ==================================
        // NOMOR HALAMAN
        // ==================================

        for (
            let page = 1;
            page <= totalPages;
            page++
        ) {

            const active =
                page === currentPage;


            html += `

                <button
                    type="button"
                    class="pagination-btn
                           min-w-[42px]
                           h-[42px]
                           inline-flex
                           items-center
                           justify-center
                           rounded-lg
                           border
                           text-sm
                           font-bold
                           transition-colors
                           ${
                               active
                                   ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                                   : 'bg-white text-slate-600 border-slate-200 hover:bg-green-50 hover:text-primary hover:border-primary/30'
                           }"
                    data-page="${page}"
                    ${
                        active
                            ? 'aria-current="page"'
                            : ''
                    }>

                    ${page}

                </button>

            `;

        }


        // ==================================
        // TOMBOL BERIKUTNYA
        // ==================================

        if (
            currentPage <
            totalPages
        ) {

            html += `

                <button
                    type="button"
                    class="pagination-btn
                           inline-flex
                           items-center
                           justify-center
                           px-4
                           py-2
                           rounded-lg
                           border
                           border-slate-200
                           bg-white
                           text-slate-600
                           text-sm
                           font-semibold
                           hover:bg-green-50
                           hover:text-primary
                           hover:border-primary/30
                           transition-colors"
                    data-page="${currentPage + 1}">

                    Berikutnya &raquo;

                </button>

            `;

        } else {

            html += `

                <button
                    type="button"
                    disabled
                    class="inline-flex
                           items-center
                           justify-center
                           px-4
                           py-2
                           rounded-lg
                           border
                           border-slate-200
                           bg-slate-50
                           text-slate-300
                           text-sm
                           font-semibold
                           cursor-not-allowed">

                    Berikutnya &raquo;

                </button>

            `;

        }


        html += `

            </div>

            <p
                class="w-full
                       text-center
                       text-xs
                       text-slate-400
                       mt-3">

                Halaman
                ${currentPage}
                dari
                ${totalPages}
                &bull;
                ${totalItems}
                berita

            </p>

        `;


        paginationSection.innerHTML =
            html;


        // ==================================
        // EVENT PAGINATION
        // ==================================

        paginationSection
            .querySelectorAll(
                '.pagination-btn'
            )
            .forEach(
                function (button) {

                    button.addEventListener(
                        'click',
                        function () {

                            if (
                                button.disabled
                            ) {

                                return;

                            }


                            const selectedPage =
                                parseInt(
                                    button.getAttribute(
                                        'data-page'
                                    ),
                                    10
                                );


                            if (
                                Number.isNaN(
                                    selectedPage
                                )
                            ) {

                                return;

                            }


                            if (
                                selectedPage < 1 ||
                                selectedPage > totalPages
                            ) {

                                return;

                            }


                            if (
                                selectedPage ===
                                currentPage
                            ) {

                                return;

                            }


                            // --------------------------
                            // GANTI HALAMAN
                            // --------------------------

                            currentPage =
                                selectedPage;


                            console.log(
                                'PINDAH KE HALAMAN:',
                                currentPage
                            );


                            // --------------------------
                            // RENDER ULANG
                            // --------------------------

                            renderBerita();


                            // --------------------------
                            // SCROLL
                            // --------------------------

                            const target =
                                currentPage === 1 &&
                                currentFilter === 'Semua' &&
                                currentSearch === '' &&
                                featuredContainer
                                    ? featuredContainer
                                    : document.getElementById(
                                        'regularSection'
                                    );


                            if (target) {

                                const top =
                                    target
                                        .getBoundingClientRect()
                                        .top +
                                    window.scrollY -
                                    100;


                                window.scrollTo({

                                    top:
                                        Math.max(
                                            0,
                                            top
                                        ),

                                    behavior:
                                        'smooth'

                                });

                            }

                        }
                    );

                }
            );

    }


    // ======================================
    // GAMBAR BERITA
    // ======================================

    function getBeritaImage(
        berita,
        type = 'card'
    ) {

        const imageUrl =
            berita.image_url;


        // ==================================
        // JIKA ADA GAMBAR
        // ==================================

        if (
            imageUrl &&
            String(
                imageUrl
            ).trim() !== ''
        ) {

            return String(
                imageUrl
            ).trim();

        }


        // ==================================
        // JIKA TIDAK ADA GAMBAR
        // ==================================

        /*
         * Untuk sementara tetap memakai
         * gambar random seperti sistem lama.
         *
         * Jika nanti ingin diganti watermark,
         * cukup ubah bagian ini.
         */

        if (
            type === 'featured'
        ) {

            return (
                'https://picsum.photos/800/600'
            );

        }


        return (
            'https://picsum.photos/400/300'
        );

    }


    // ======================================
    // FORMAT TANGGAL
    // ======================================

    function formatTanggal(
        dateValue
    ) {

        if (!dateValue) {

            return 'Tanggal tidak tersedia';

        }


        const date =
            new Date(
                dateValue
            );


        if (
            Number.isNaN(
                date.getTime()
            )
        ) {

            return 'Tanggal tidak tersedia';

        }


        return date.toLocaleDateString(
            'id-ID',
            {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }
        );

    }

}

// ======================================
// LOAD BERITA DARI SUPABASE
// ======================================

async function loadBerita() {
    const { data, error } = await supabaseClient
        .from("berita")
        .select("*")
        .order("id", { ascending: false })
        .limit(2);

    const container = document.getElementById("berita-container");

    if (!container) {
        return;
    }

    if (error) {
        container.innerHTML = `
            <p class="text-red-500">
                Gagal memuat data berita.
            </p>
        `;
        return;
    }

    if (!data || data.length === 0) {
        container.innerHTML = `
            <p class="text-gray-500">
                Belum ada berita.
            </p>
        `;
        return;
    }

    let html = "";

    data.forEach((berita) => {
        let image = "https://picsum.photos/400/300";
        if (berita.image_url && berita.image_url.trim() !== "") {
            image = berita.image_url;
        }

        const isRoot = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') || !window.location.pathname.includes('/pages/');
        const basePath = isRoot ? 'pages/' : '';

        html += `
        <a href="${basePath}detail-berita.html?slug=${berita.slug}" class="block bg-white rounded-2xl p-4 border border-slate-100 shadow-md hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group">

            <div class="overflow-hidden rounded-xl mb-4 h-48">
                <img
                    src="${image}"
                    alt="${berita.title}"
                    class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500">
            </div>

            <div class="space-y-3">

                <span class="bg-green-50 text-primary text-xs font-bold px-3 py-1 rounded-full">
                    ${berita.category}
                </span>

                <h3 class="text-xl font-bold text-slate-800 leading-snug group-hover:text-primary transition-colors">
                    ${berita.title}
                </h3>

                <p class="text-sm text-slate-500 line-clamp-2">
                    ${berita.excerpt}
                </p>

            </div>
        </a>
        `;
    });

    container.innerHTML = html;
}
// ======================================
// ESCAPE HTML
// ======================================

function escapeHTML(text) {
    if (text === null || text === undefined) {
        return '';
    }

    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}
// ======================================
// LOAD AGENDA TERDEKAT DARI SUPABASE
// ======================================

async function loadAgendaTerdekat() {

    const container = document.getElementById("agenda-container");

    // Pastikan container tersedia
    if (!container) {
        return;
    }

    // Cek Supabase Client
    if (!window.supabaseClient) {
        console.error("SUPABASE CLIENT TIDAK TERSEDIA");

        container.innerHTML = `
            <div class="text-center py-6 text-red-500">
                Gagal terhubung ke server.
            </div>
        `;

        return;
    }

    try {

        // Ambil tanggal hari ini
        const today = new Date();

        const tahun = today.getFullYear();
        const bulan = String(today.getMonth() + 1).padStart(2, "0");
        const tanggal = String(today.getDate()).padStart(2, "0");

        const todayString = `${tahun}-${bulan}-${tanggal}`;

        // Ambil maksimal 3 agenda terdekat
        const { data, error } = await window.supabaseClient
            .from("agenda")
            .select("*")
            .gte("date", todayString)
            .order("date", { ascending: true })
            .order("id", { ascending: true })
            .limit(3);

        // Jika Supabase error
        if (error) {

            console.error(
                "GAGAL MEMUAT AGENDA:",
                error
            );

            container.innerHTML = `
                <div class="text-center py-6 text-red-500">
                    Gagal memuat agenda.
                </div>
            `;

            return;
        }

        // Jika belum ada agenda
        if (!data || data.length === 0) {

            container.innerHTML = `
                <div class="text-center py-8">

                    <div class="text-4xl mb-3">
                        📅
                    </div>

                    <p class="font-semibold text-slate-700">
                        Belum ada agenda terdekat
                    </p>

                    <p class="text-sm text-slate-500 mt-1">
                        Agenda kegiatan desa akan ditampilkan di sini.
                    </p>

                </div>
            `;

            return;
        }

        // Render agenda
        container.innerHTML = data
            .map((agenda, index) => {

                const date = new Date(
                    `${agenda.date}T00:00:00`
                );

                const bulan = date.toLocaleDateString(
                    "id-ID",
                    {
                        month: "short"
                    }
                );

                const tanggal = date.toLocaleDateString(
                    "id-ID",
                    {
                        day: "2-digit"
                    }
                );

                const time =
                    agenda.time || "Waktu belum ditentukan";

                const location =
                    agenda.location || "Lokasi belum ditentukan";

                const title =
                    agenda.title || "Tanpa judul";

                return `

                    ${index > 0
                        ? '<div class="w-full h-px bg-slate-100"></div>'
                        : ''
                    }

                    <div
                        class="flex gap-4 items-start group">

                        <!-- TANGGAL -->
                        <div
                            class="bg-slate-50 border border-slate-100 rounded-xl p-2 text-center min-w-[70px] group-hover:bg-primary group-hover:border-primary transition-colors">

                            <p
                                class="text-xs font-bold text-slate-500 group-hover:text-green-100 uppercase">

                                ${bulan}

                            </p>

                            <p
                                class="text-2xl font-bold text-primary group-hover:text-white leading-none mt-1">

                                ${tanggal}

                            </p>

                        </div>


                        <!-- INFORMASI AGENDA -->
                        <div class="min-w-0">

                            <h4
                                class="font-bold text-slate-800 group-hover:text-primary transition-colors">

                                ${escapeHTML(title)}

                            </h4>

                            <p
                                class="text-sm text-slate-500 mt-1 flex items-center gap-1">

                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    class="h-4 w-4 flex-shrink-0"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor">

                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />

                                </svg>

                                ${escapeHTML(time)}

                                <span> - </span>

                                ${escapeHTML(location)}

                            </p>

                        </div>

                    </div>

                `;

            })
            .join("");

    } catch (error) {

        console.error(
            "ERROR LOAD AGENDA:",
            error
        );

        container.innerHTML = `
            <div class="text-center py-6 text-red-500">
                Terjadi kesalahan saat memuat agenda.
            </div>
        `;

    }

}
// ======================================
// LOAD UMKM UNGGULAN UNTUK BERANDA
// ======================================

async function loadUMKMBeranda() {

    const container =
        document.getElementById("umkm-beranda-container");

    // Jika container tidak ada, hentikan
    if (!container) {
        return;
    }

    // Cek Supabase
    if (!window.supabaseClient) {

        console.error(
            "SUPABASE CLIENT TIDAK TERSEDIA"
        );

        container.innerHTML = `
            <div class="col-span-full text-center py-10 text-red-500">
                Gagal terhubung ke server.
            </div>
        `;

        return;
    }


    try {

        // ==================================
        // AMBIL DATA UMKM
        // ==================================

        const { data, error } =
            await window.supabaseClient
                .from("umkm")
                .select("*")
                .order("created_at", {
                    ascending: false
                })
                .limit(4);


        // ==================================
        // CEK ERROR
        // ==================================

        if (error) {

            console.error(
                "GAGAL MEMUAT UMKM:",
                error
            );

            container.innerHTML = `
                <div class="col-span-full text-center py-10 text-red-500">
                    Gagal memuat produk UMKM.
                </div>
            `;

            return;
        }


        // ==================================
        // JIKA BELUM ADA DATA
        // ==================================

        if (!data || data.length === 0) {

            container.innerHTML = `
                <div class="col-span-full text-center py-10">

                    <div class="text-4xl mb-3">
                        🛍️
                    </div>

                    <p class="font-semibold text-slate-700">
                        Belum ada produk UMKM
                    </p>

                    <p class="text-sm text-slate-500 mt-1">
                        Data UMKM Desa Margamulya belum tersedia.
                    </p>

                </div>
            `;

            return;
        }


        // ==================================
        // RENDER DATA
        // ==================================

        container.innerHTML = data
            .map((umkm) => {

                const image =
                    umkm.image_url ||
                    "https://placehold.co/600x400?text=UMKM";

                const name =
                    umkm.name || "Produk UMKM";

                const category =
                    umkm.category || "UMKM";

                const description =
                    umkm.description ||
                    "Produk unggulan Desa Margamulya.";

                const price =
                    umkm.price_range || "Harga belum tersedia";


                return `

                    <div
                        class="bg-background rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
                    >

                        <!-- GAMBAR -->
                        <div
                            class="relative overflow-hidden rounded-xl h-48 mb-4"
                        >

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(name)}"
                                class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                            >

                            <!-- KATEGORI -->
                            <span
                                class="absolute top-3 left-3 bg-white/95 text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm"
                            >
                                ${escapeHTML(category)}
                            </span>

                        </div>


                        <!-- NAMA -->
                        <h4
                            class="font-bold text-slate-800 text-lg line-clamp-1"
                        >
                            ${escapeHTML(name)}
                        </h4>


                        <!-- DESKRIPSI -->
                        <p
                            class="text-sm text-slate-500 mt-1 mb-3 line-clamp-2"
                        >
                            ${escapeHTML(description)}
                        </p>


                        <!-- HARGA -->
                        <div
                            class="flex justify-between items-center mt-auto"
                        >

                            <span
                                class="font-bold text-primary"
                            >
                                ${escapeHTML(price)}
                            </span>


                            <a
                                href="pages/umkm.html"
                                class="bg-primary text-white text-xs px-3 py-1.5 rounded-lg hover:bg-green-800 transition-colors"
                            >
                                Lihat
                            </a>

                        </div>

                    </div>

                `;

            })
            .join("");


    } catch (error) {

        console.error(
            "ERROR LOAD UMKM BERANDA:",
            error
        );

        container.innerHTML = `
            <div class="col-span-full text-center py-10 text-red-500">
                Terjadi kesalahan saat memuat produk UMKM.
            </div>
        `;

    }

}
// ======================================
// LOAD GALERI UNTUK BERANDA
// ======================================

async function loadGaleriBeranda() {

    const container =
        document.getElementById(
            "galeri-beranda-container"
        );

    // Jika halaman tidak mempunyai galeri
    if (!container) {
        return;
    }


    // Cek Supabase
    if (!window.supabaseClient) {

        console.error(
            "SUPABASE CLIENT TIDAK TERSEDIA"
        );

        container.innerHTML = `
            <div class="col-span-full text-center py-10 text-red-500">
                Gagal terhubung ke server.
            </div>
        `;

        return;
    }


    try {

        // ==================================
        // AMBIL DATA GALERI
        // ==================================

        const {
            data,
            error
        } = await window.supabaseClient
            .from("galeri")
            .select("*")
            .order("created_at", {
                ascending: false
            })
            .limit(4);


        // ==================================
        // CEK ERROR
        // ==================================

        if (error) {

            console.error(
                "GAGAL MEMUAT GALERI:",
                error
            );

            container.innerHTML = `
                <div class="col-span-full text-center py-10 text-red-500">
                    Gagal memuat galeri.
                </div>
            `;

            return;
        }


        // ==================================
        // BELUM ADA DATA
        // ==================================

        if (!data || data.length === 0) {

            container.innerHTML = `
                <div class="col-span-full text-center py-10">

                    <div class="text-4xl mb-3">
                        🖼️
                    </div>

                    <p class="font-semibold text-slate-700">
                        Belum ada foto galeri
                    </p>

                    <p class="text-sm text-slate-500 mt-1">
                        Dokumentasi kegiatan desa belum tersedia.
                    </p>

                </div>
            `;

            return;
        }


        // ==================================
        // RENDER GALERI
        // ==================================

        container.innerHTML =
            data.map((galeri, index) => {

                const image =
                    galeri.image_url ||
                    "https://placehold.co/600x400?text=Galeri";

                const title =
                    galeri.title ||
                    "Galeri Desa Margamulya";


                // Foto pertama dibuat besar
                if (index === 0) {

                    return `
                        <div
                            class="col-span-2 row-span-2 overflow-hidden rounded-2xl"
                        >

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(title)}"
                                class="w-full h-full min-h-[300px] object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                            >

                        </div>
                    `;

                }


                // Foto kedua
                if (index === 1) {

                    return `
                        <div
                            class="overflow-hidden rounded-2xl"
                        >

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(title)}"
                                class="w-full h-full min-h-[140px] object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                            >

                        </div>
                    `;

                }


                // Foto ketiga
                if (index === 2) {

                    return `
                        <div
                            class="overflow-hidden rounded-2xl"
                        >

                            <img
                                src="${escapeHTML(image)}"
                                alt="${escapeHTML(title)}"
                                class="w-full h-full min-h-[140px] object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                            >

                        </div>
                    `;

                }


                // Foto keempat
                return `
                    <div
                        class="col-span-2 overflow-hidden rounded-2xl"
                    >

                        <img
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(title)}"
                            class="w-full h-48 md:h-full object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                        >

                    </div>
                `;

            }).join("");


    } catch (error) {

        console.error(
            "ERROR LOAD GALERI BERANDA:",
            error
        );

        container.innerHTML = `
            <div class="col-span-full text-center py-10 text-red-500">
                Terjadi kesalahan saat memuat galeri.
            </div>
        `;

    }

}
// ======================================
// LOAD PENGUMUMAN UNTUK BERANDA
// ======================================

async function loadPengumumanBeranda() {

    const container =
        document.getElementById(
            "pengumuman-beranda-container"
        );

    const button =
        document.getElementById(
            "btn-pengumuman-beranda"
        );


    // Jika bukan halaman beranda
    if (!container) {
        return;
    }


    // ==================================
    // CEK SUPABASE
    // ==================================

    if (!window.supabaseClient) {

        console.error(
            "SUPABASE CLIENT TIDAK TERSEDIA"
        );

        container.innerHTML = `
            <h3 class="text-xl font-bold text-red-500">
                Gagal terhubung ke server
            </h3>

            <p class="text-slate-500 mt-1">
                Pengumuman tidak dapat dimuat.
            </p>
        `;

        return;
    }


    try {

        // ==================================
        // AMBIL PENGUMUMAN TERBARU
        // ==================================

        const {
            data,
            error
        } = await window.supabaseClient

            .from("pengumuman")

            .select(`
                id,
                title,
                excerpt,
                category,
                is_important,
                status,
                published_at,
                created_at
            `)

            .eq("status", "published")

            .order("published_at", {
                ascending: false
            })

            .limit(1);


        // ==================================
        // CEK ERROR
        // ==================================

        if (error) {

            console.error(
                "GAGAL MEMUAT PENGUMUMAN:",
                error
            );

            container.innerHTML = `
                <h3 class="text-xl font-bold text-red-500">
                    Gagal memuat pengumuman
                </h3>

                <p class="text-slate-500 mt-1">
                    Silakan coba lagi nanti.
                </p>
            `;

            return;
        }


        // ==================================
        // BELUM ADA PENGUMUMAN
        // ==================================

        if (!data || data.length === 0) {

            container.innerHTML = `
                <h3 class="text-xl font-bold text-slate-800">
                    Belum Ada Pengumuman
                </h3>

                <p class="text-slate-600 mt-1">
                    Belum ada pengumuman terbaru dari Pemerintah Desa Margamulya.
                </p>
            `;


            if (button) {

                button.href =
                    "pages/pengumuman.html";

                button.textContent =
                    "Lihat Semua Pengumuman";

            }

            return;
        }


        // ==================================
        // AMBIL PENGUMUMAN
        // ==================================

        const pengumuman =
            data[0];


        // ==================================
        // JUDUL
        // ==================================

        const title =
            pengumuman.title ||
            "Pengumuman Desa";


        // ==================================
        // DESKRIPSI
        // ==================================

        const excerpt =
            pengumuman.excerpt ||
            "Informasi terbaru dari Pemerintah Desa Margamulya.";


        // ==================================
        // TAMPILKAN KE HALAMAN
        // ==================================

        container.innerHTML = `

            <span
                class="inline-block text-xs font-bold
                       uppercase tracking-wider
                       text-amber-600 mb-1"
            >
                ${escapeHTML(
                    pengumuman.category ||
                    "Pengumuman"
                )}
            </span>


            <h3
                class="text-xl font-bold text-slate-800"
            >
                ${escapeHTML(title)}
            </h3>


            <p
                class="text-slate-600 mt-1"
            >
                ${escapeHTML(excerpt)}
            </p>

        `;


        // ==================================
        // LINK DETAIL
        // ==================================

        if (button) {

            button.href =
                `pages/detail-pengumuman.html?id=${encodeURIComponent(
                    pengumuman.id
                )}`;

            button.textContent =
                "Lihat Detail";

        }


        console.log(
            "PENGUMUMAN BERANDA:",
            pengumuman
        );


    } catch (error) {

        console.error(
            "ERROR LOAD PENGUMUMAN BERANDA:",
            error
        );

        container.innerHTML = `
            <h3 class="text-xl font-bold text-red-500">
                Terjadi kesalahan
            </h3>

            <p class="text-slate-500 mt-1">
                Pengumuman tidak dapat dimuat.
            </p>
        `;

    }

}