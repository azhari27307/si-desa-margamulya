// =========================================================
// MAIN.JS - SI-DESA MARGAMULYA
// =========================================================
// Fungsi:
// - Navbar
// - Mobile menu
// - Filter & search umum
// - Share button
// - Berita beranda
// - Agenda beranda
// - UMKM beranda
// - Galeri beranda
// - Pengumuman beranda
//
// CATATAN PENTING:
// Halaman informasi.html / Berita PUBLIC ditangani oleh
// berita.js.
//
// main.js TIDAK merender berita pada informasi.html.
// =========================================================


// =========================================================
// DOM READY
// =========================================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // FUNGSI BERANDA / KOMPONEN
    // =====================================================

    loadAgendaTerdekat();
    loadUMKMBeranda();
    loadGaleriBeranda();
    loadPengumumanBeranda();


    // =====================================================
    // MOBILE MENU
    // =====================================================

    const btnMobileMenu =
        document.getElementById("btn-mobile-menu");

    const mobileMenu =
        document.getElementById("mobile-menu");

    if (
        btnMobileMenu &&
        mobileMenu
    ) {

        const iconMenu =
            btnMobileMenu.querySelector(".icon-menu");

        const iconClose =
            btnMobileMenu.querySelector(".icon-close");


        btnMobileMenu.addEventListener(
            "click",
            function () {

                const isHidden =
                    mobileMenu.classList.contains("hidden");


                if (isHidden) {

                    mobileMenu.classList.remove("hidden");

                    if (iconMenu) {
                        iconMenu.classList.add("hidden");
                    }

                    if (iconClose) {
                        iconClose.classList.remove("hidden");
                    }

                } else {

                    mobileMenu.classList.add("hidden");

                    if (iconMenu) {
                        iconMenu.classList.remove("hidden");
                    }

                    if (iconClose) {
                        iconClose.classList.add("hidden");
                    }

                }

            }
        );

    }


    // =====================================================
    // NAVBAR SCROLL
    // =====================================================

    const navbar =
        document.getElementById("navbar");


    if (navbar) {

        window.addEventListener(
            "scroll",
            function () {

                if (window.scrollY > 20) {

                    navbar.classList.add(
                        "shadow-md",
                        "bg-white/95",
                        "backdrop-blur-sm"
                    );

                    navbar.classList.remove(
                        "bg-white"
                    );

                } else {

                    navbar.classList.add(
                        "bg-white"
                    );

                    navbar.classList.remove(
                        "shadow-md",
                        "bg-white/95",
                        "backdrop-blur-sm"
                    );

                }

            }
        );

    }


    // =====================================================
    // FILTER & SEARCH GLOBAL
    // =====================================================
    //
    // PENTING:
    //
    // informasi.html TIDAK diproses oleh main.js.
    //
    // Halaman tersebut sepenuhnya menggunakan berita.js.
    //
    // Ini mencegah dua sistem berita berjalan bersamaan.
    // =====================================================

    const currentPath =
        window.location.pathname;


    const isBeritaPage =
        currentPath.includes("informasi.html");


    const isAgendaPage =
        currentPath.includes("agenda.html");


    const isPengumumanPage =
        currentPath.includes("pengumuman.html");


    const isGaleriPage =
        currentPath.includes("galeri.html");


    if (
        !isBeritaPage &&
        !isAgendaPage &&
        !isPengumumanPage &&
        !isGaleriPage
    ) {

        initFilterSearch();

    }


    // =====================================================
    // SHARE BUTTON
    // =====================================================

    initShareButtons();


    // =====================================================
    // LOAD BERITA UNTUK BERANDA
    // =====================================================

    const isHomePage =
        currentPath.endsWith("index.html") ||
        currentPath.endsWith("/") ||
        !currentPath.includes("/pages/");


    if (isHomePage) {

        loadBerita();

    }

});


// =========================================================
// FILTER & SEARCH GLOBAL
// =========================================================

function initFilterSearch() {

    const filterBtns =
        document.querySelectorAll(
            ".filter-btn"
        );


    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const newsCards =
        document.querySelectorAll(
            ".news-card"
        );


    const featuredSection =
        document.getElementById(
            "featuredSection"
        );


    const regularSection =
        document.getElementById(
            "regularSection"
        );


    const emptyState =
        document.getElementById(
            "emptyState"
        );


    const resetFilterBtn =
        document.getElementById(
            "resetFilterBtn"
        );


    const paginationSection =
        document.getElementById(
            "paginationSection"
        );


    // Jika tidak ada elemen yang diperlukan,
    // hentikan fungsi.

    if (
        filterBtns.length === 0 &&
        !searchInput &&
        newsCards.length === 0
    ) {

        return;

    }


    // =====================================================
    // AMBIL DATA CARD YANG SUDAH ADA
    // =====================================================

    const newsData =
        Array.from(newsCards).map(
            function (card) {

                const titleEl =
                    card.querySelector(
                        ".news-title"
                    );


                const descEl =
                    card.querySelector(
                        ".news-desc"
                    );


                return {

                    element: card,

                    category:
                        card.getAttribute(
                            "data-category"
                        ) || "",

                    title:
                        titleEl
                            ? titleEl.innerText.toLowerCase()
                            : "",

                    desc:
                        descEl
                            ? descEl.innerText.toLowerCase()
                            : ""

                };

            }
        );


    let currentFilter =
        "Semua";


    let currentSearch =
        "";


    // =====================================================
    // FILTER DATA
    // =====================================================

    function filterData() {

        let visibleCount =
            0;


        let featuredVisible =
            0;


        let regularVisible =
            0;


        newsData.forEach(
            function (news) {

                const dbCategory =
                    (
                        news.category ||
                        ""
                    )
                    .trim()
                    .toLowerCase();


                const filterCategory =
                    (
                        currentFilter ||
                        ""
                    )
                    .trim()
                    .toLowerCase();


                const matchCategory =
                    currentFilter === "Semua" ||
                    dbCategory === filterCategory;


                const titleSafe =
                    (
                        news.title ||
                        ""
                    ).toLowerCase();


                const descSafe =
                    (
                        news.desc ||
                        ""
                    ).toLowerCase();


                const searchSafe =
                    (
                        currentSearch ||
                        ""
                    )
                    .trim()
                    .toLowerCase();


                const matchSearch =
                    searchSafe === "" ||
                    titleSafe.includes(searchSafe) ||
                    descSafe.includes(searchSafe);


                if (
                    matchCategory &&
                    matchSearch
                ) {

                    news.element.style.display =
                        "";


                    visibleCount++;


                    if (
                        featuredSection &&
                        news.element.closest(
                            "#featuredSection"
                        )
                    ) {

                        featuredVisible++;

                    } else if (
                        regularSection &&
                        news.element.closest(
                            "#regularSection"
                        )
                    ) {

                        regularVisible++;

                    }

                } else {

                    news.element.style.display =
                        "none";

                }

            }
        );


        // =================================================
        // SECTION FEATURED
        // =================================================

        if (featuredSection) {

            featuredSection.style.display =
                featuredVisible > 0
                    ? ""
                    : "none";

        }


        // =================================================
        // SECTION REGULAR
        // =================================================

        if (regularSection) {

            regularSection.style.display =
                regularVisible > 0
                    ? ""
                    : "none";

        }


        // =================================================
        // EMPTY STATE
        // =================================================

        if (visibleCount === 0) {

            if (emptyState) {

                emptyState.classList.remove(
                    "hidden"
                );

                emptyState.classList.add(
                    "flex"
                );

            }


            if (paginationSection) {

                paginationSection.style.display =
                    "none";

            }

        } else {

            if (emptyState) {

                emptyState.classList.add(
                    "hidden"
                );

                emptyState.classList.remove(
                    "flex"
                );

            }


            if (paginationSection) {

                paginationSection.style.display =
                    "";

            }

        }

    }


    // =====================================================
    // FILTER BUTTON
    // =====================================================

    const filterContainer =
        document.querySelector(
            ".flex.flex-wrap.justify-center.gap-2"
        ) ||
        document.body;


    filterContainer.addEventListener(
        "click",
        function (event) {

            const target =
                event.target.closest(
                    ".filter-btn"
                );


            if (!target) {

                return;

            }


            // Reset semua tombol

            filterBtns.forEach(
                function (button) {

                    button.classList.remove(
                        "bg-primary",
                        "text-white",
                        "shadow-md",
                        "shadow-primary/20"
                    );


                    button.classList.add(
                        "bg-slate-50",
                        "text-slate-600",
                        "hover:bg-green-50",
                        "hover:text-primary",
                        "border",
                        "border-slate-200",
                        "hover:border-primary/30"
                    );

                }
            );


            // Aktifkan tombol yang dipilih

            target.classList.remove(
                "bg-slate-50",
                "text-slate-600",
                "hover:bg-green-50",
                "hover:text-primary",
                "border",
                "border-slate-200",
                "hover:border-primary/30"
            );


            target.classList.add(
                "bg-primary",
                "text-white",
                "shadow-md",
                "shadow-primary/20"
            );


            currentFilter =
                target.getAttribute(
                    "data-filter"
                ) ||
                "Semua";


            filterData();

        }
    );


    // =====================================================
    // SEARCH
    // =====================================================

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            function (event) {

                currentSearch =
                    event.target.value
                        .toLowerCase();


                filterData();

            }
        );

    }


    // =====================================================
    // RESET
    // =====================================================

    if (resetFilterBtn) {

        resetFilterBtn.addEventListener(
            "click",
            function () {

                if (searchInput) {

                    searchInput.value =
                        "";

                }


                currentSearch =
                    "";


                const btnSemua =
                    document.querySelector(
                        '.filter-btn[data-filter="Semua"]'
                    );


                if (btnSemua) {

                    btnSemua.click();

                }

            }
        );

    }

}


// =========================================================
// SHARE BUTTON
// =========================================================

function initShareButtons() {

    const btnShareWa =
        document.querySelectorAll(
            ".share-wa"
        );


    const btnShareLink =
        document.querySelectorAll(
            ".share-link"
        );


    // =====================================================
    // WHATSAPP
    // =====================================================

    btnShareWa.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    const url =
                        encodeURIComponent(
                            window.location.href
                        );


                    const title =
                        encodeURIComponent(
                            document.title
                        );


                    window.open(
                        `https://api.whatsapp.com/send?text=${title}%20${url}`,
                        "_blank"
                    );

                }
            );

        }
    );


    // =====================================================
    // COPY LINK
    // =====================================================

    btnShareLink.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();


                    const url =
                        window.location.href;


                    if (
                        navigator.clipboard
                    ) {

                        navigator.clipboard
                            .writeText(url)
                            .then(
                                function () {

                                    alert(
                                        "Tautan berhasil disalin!"
                                    );

                                }
                            )
                            .catch(
                                function () {

                                    alert(
                                        "Gagal menyalin tautan."
                                    );

                                }
                            );

                    } else {

                        const textArea =
                            document.createElement(
                                "textarea"
                            );


                        textArea.value =
                            url;


                        document.body.appendChild(
                            textArea
                        );


                        textArea.select();


                        try {

                            document.execCommand(
                                "copy"
                            );


                            alert(
                                "Tautan berhasil disalin!"
                            );

                        } catch (error) {

                            alert(
                                "Gagal menyalin tautan."
                            );

                        }


                        document.body.removeChild(
                            textArea
                        );

                    }

                }
            );

        }
    );

}


// =========================================================
// BERITA BERANDA
// =========================================================
//
// PENTING:
//
// Ini HANYA untuk berita yang tampil di BERANDA.
//
// Halaman informasi.html menggunakan berita.js.
//
// Tidak menggunakan picsum.photos.
// =========================================================

async function loadBerita() {

    const container =
        document.getElementById(
            "berita-container"
        );


    if (!container) {

        return;

    }


    if (!window.supabaseClient) {

        container.innerHTML = `
            <p class="text-red-500">
                Gagal terhubung ke server.
            </p>
        `;

        return;

    }


    try {

        const {
            data,
            error
        } = await window.supabaseClient
            .from("berita")
            .select("*")
            .order("id", {
                ascending: false
            })
            .limit(2);


        if (error) {

            console.error(
                "GAGAL MEMUAT BERITA:",
                error
            );


            container.innerHTML = `
                <p class="text-red-500">
                    Gagal memuat data berita.
                </p>
            `;

            return;

        }


        if (
            !data ||
            data.length === 0
        ) {

            container.innerHTML = `
                <p class="text-gray-500">
                    Belum ada berita.
                </p>
            `;

            return;

        }


        const isRoot =
            window.location.pathname.endsWith(
                "index.html"
            ) ||
            window.location.pathname.endsWith(
                "/"
            ) ||
            !window.location.pathname.includes(
                "/pages/"
            );


        const basePath =
            isRoot
                ? "pages/"
                : "";


        let html =
            "";


        data.forEach(
            function (berita) {

                const image =
                    berita.image_url &&
                    String(
                        berita.image_url
                    ).trim() !== ""
                        ? berita.image_url
                        : "";


                const mediaHTML =
                    createBeritaMedia(
                        image,
                        berita.title
                    );


                html += `

                    <a
                        href="${basePath}detail-berita.html?slug=${encodeURIComponent(
                            berita.slug || ""
                        )}"
                        class="block bg-white rounded-2xl p-4 border border-slate-100 shadow-md hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                    >

                        <div
                            class="overflow-hidden rounded-xl mb-4 h-48"
                        >

                            ${mediaHTML}

                        </div>


                        <div class="space-y-3">

                            <span
                                class="bg-green-50 text-primary text-xs font-bold px-3 py-1 rounded-full"
                            >
                                ${escapeHTML(
                                    berita.category ||
                                    "Berita"
                                )}
                            </span>


                            <h3
                                class="text-xl font-bold text-slate-800 leading-snug group-hover:text-primary transition-colors"
                            >
                                ${escapeHTML(
                                    berita.title ||
                                    "Tanpa Judul"
                                )}
                            </h3>


                            <p
                                class="text-sm text-slate-500 line-clamp-2"
                            >
                                ${escapeHTML(
                                    berita.excerpt ||
                                    ""
                                )}
                            </p>

                        </div>

                    </a>

                `;

            }
        );


        container.innerHTML =
            html;


    } catch (error) {

        console.error(
            "ERROR LOAD BERITA:",
            error
        );


        container.innerHTML = `
            <p class="text-red-500">
                Terjadi kesalahan saat memuat berita.
            </p>
        `;

    }

}


// =========================================================
// MEDIA BERITA BERANDA
// =========================================================

function createBeritaMedia(
    image,
    title
) {

    // =====================================================
    // JIKA ADA FOTO
    // =====================================================

    if (
        image &&
        String(image).trim() !== ""
    ) {

        return `

            <img
                src="${escapeHTML(image)}"
                alt="${escapeHTML(
                    title || "Berita Desa"
                )}"
                class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                onerror="this.style.display='none'; this.nextElementSibling.classList.remove('hidden');"
            >

            <div
                class="hidden w-full h-full bg-slate-100 items-center justify-center"
            >

                <div class="text-center opacity-40">

                    <div
                        class="text-2xl font-extrabold tracking-widest text-slate-400"
                    >
                        BERITA DESA
                    </div>

                    <div
                        class="text-xs text-slate-400 mt-2 tracking-wider"
                    >
                        SI-DESA MARGAMULYA
                    </div>

                </div>

            </div>

        `;

    }


    // =====================================================
    // JIKA TIDAK ADA FOTO
    // =====================================================

    return `

        <div
            class="w-full h-full bg-slate-100 flex items-center justify-center relative overflow-hidden"
        >

            <div
                class="absolute inset-0 flex items-center justify-center"
            >

                <div
                    class="text-center select-none opacity-40"
                >

                    <div
                        class="text-3xl font-extrabold tracking-widest text-slate-400"
                    >
                        BERITA DESA
                    </div>

                    <div
                        class="text-xs text-slate-400 mt-2 font-medium tracking-wider"
                    >
                        SI-DESA MARGAMULYA
                    </div>

                </div>

            </div>


            <div
                class="absolute -rotate-12 text-slate-300 text-4xl font-bold opacity-20 bottom-4 right-4"
            >
                SI-DESA
            </div>

        </div>

    `;

}


// =========================================================
// ESCAPE HTML
// =========================================================

function escapeHTML(text) {

    if (
        text === null ||
        text === undefined
    ) {

        return "";

    }


    return String(text)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


// =========================================================
// AGENDA TERDEKAT
// =========================================================

async function loadAgendaTerdekat() {

    const container =
        document.getElementById(
            "agenda-container"
        );


    if (!container) {

        return;

    }


    if (!window.supabaseClient) {

        console.error(
            "SUPABASE CLIENT TIDAK TERSEDIA"
        );


        container.innerHTML = `
            <div class="text-center py-6 text-red-500">
                Gagal terhubung ke server.
            </div>
        `;

        return;

    }


    try {

        const today =
            new Date();


        const tahun =
            today.getFullYear();


        const bulan =
            String(
                today.getMonth() + 1
            ).padStart(
                2,
                "0"
            );


        const tanggal =
            String(
                today.getDate()
            ).padStart(
                2,
                "0"
            );


        const todayString =
            `${tahun}-${bulan}-${tanggal}`;


        const {
            data,
            error
        } = await window.supabaseClient
            .from("agenda")
            .select("*")
            .gte(
                "date",
                todayString
            )
            .order(
                "date",
                {
                    ascending: true
                }
            )
            .order(
                "id",
                {
                    ascending: true
                }
            )
            .limit(3);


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


        if (
            !data ||
            data.length === 0
        ) {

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


        container.innerHTML =
            data.map(
                function (agenda, index) {

                    const date =
                        new Date(
                            `${agenda.date}T00:00:00`
                        );


                    const bulan =
                        date.toLocaleDateString(
                            "id-ID",
                            {
                                month: "short"
                            }
                        );


                    const tanggal =
                        date.toLocaleDateString(
                            "id-ID",
                            {
                                day: "2-digit"
                            }
                        );


                    const time =
                        agenda.time ||
                        "Waktu belum ditentukan";


                    const location =
                        agenda.location ||
                        "Lokasi belum ditentukan";


                    const title =
                        agenda.title ||
                        "Tanpa judul";


                    return `

                        ${
                            index > 0
                                ? '<div class="w-full h-px bg-slate-100"></div>'
                                : ""
                        }


                        <div
                            class="flex gap-4 items-start group"
                        >

                            <div
                                class="bg-slate-50 border border-slate-100 rounded-xl p-2 text-center min-w-[70px] group-hover:bg-primary group-hover:border-primary transition-colors"
                            >

                                <p
                                    class="text-xs font-bold text-slate-500 group-hover:text-green-100 uppercase"
                                >
                                    ${escapeHTML(
                                        bulan
                                    )}
                                </p>


                                <p
                                    class="text-2xl font-bold text-primary group-hover:text-white leading-none mt-1"
                                >
                                    ${escapeHTML(
                                        tanggal
                                    )}
                                </p>

                            </div>


                            <div class="min-w-0">

                                <h4
                                    class="font-bold text-slate-800 group-hover:text-primary transition-colors"
                                >
                                    ${escapeHTML(
                                        title
                                    )}
                                </h4>


                                <p
                                    class="text-sm text-slate-500 mt-1 flex items-center gap-1"
                                >

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        class="h-4 w-4 flex-shrink-0"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >

                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                        />

                                    </svg>


                                    ${escapeHTML(
                                        time
                                    )}

                                    <span>
                                        -
                                    </span>

                                    ${escapeHTML(
                                        location
                                    )}

                                </p>

                            </div>

                        </div>

                    `;

                }
            )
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


// =========================================================
// UMKM BERANDA
// =========================================================

async function loadUMKMBeranda() {

    const container =
        document.getElementById(
            "umkm-beranda-container"
        );


    if (!container) {

        return;

    }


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

        const {
            data,
            error
        } = await window.supabaseClient
            .from("umkm")
            .select("*")
            .order(
                "created_at",
                {
                    ascending: false
                }
            )
            .limit(4);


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


        if (
            !data ||
            data.length === 0
        ) {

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


        container.innerHTML =
            data.map(
                function (umkm) {

                    const image =
                        umkm.image_url ||
                        "https://placehold.co/600x400?text=UMKM";


                    const name =
                        umkm.name ||
                        "Produk UMKM";


                    const category =
                        umkm.category ||
                        "UMKM";


                    const description =
                        umkm.description ||
                        "Produk unggulan Desa Margamulya.";


                    const price =
                        umkm.price_range ||
                        "Harga belum tersedia";


                    return `

                        <div
                            class="bg-background rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
                        >

                            <div
                                class="relative overflow-hidden rounded-xl h-48 mb-4"
                            >

                                <img
                                    src="${escapeHTML(image)}"
                                    alt="${escapeHTML(name)}"
                                    class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                >


                                <span
                                    class="absolute top-3 left-3 bg-white/95 text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm"
                                >
                                    ${escapeHTML(
                                        category
                                    )}
                                </span>

                            </div>


                            <h4
                                class="font-bold text-slate-800 text-lg line-clamp-1"
                            >
                                ${escapeHTML(
                                    name
                                )}
                            </h4>


                            <p
                                class="text-sm text-slate-500 mt-1 mb-3 line-clamp-2"
                            >
                                ${escapeHTML(
                                    description
                                )}
                            </p>


                            <div
                                class="flex justify-between items-center mt-auto"
                            >

                                <span
                                    class="font-bold text-primary"
                                >
                                    ${escapeHTML(
                                        price
                                    )}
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

                }
            )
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


// =========================================================
// GALERI BERANDA
// =========================================================

async function loadGaleriBeranda() {

    const container =
        document.getElementById(
            "galeri-beranda-container"
        );


    if (!container) {

        return;

    }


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

        const {
            data,
            error
        } = await window.supabaseClient
            .from("galeri")
            .select("*")
            .order(
                "created_at",
                {
                    ascending: false
                }
            )
            .limit(4);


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


        if (
            !data ||
            data.length === 0
        ) {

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


        container.innerHTML =
            data.map(
                function (galeri, index) {

                    const image =
                        galeri.image_url ||
                        "https://placehold.co/600x400?text=Galeri";


                    const title =
                        galeri.title ||
                        "Galeri Desa Margamulya";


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

                }
            )
            .join("");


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


// =========================================================
// PENGUMUMAN BERANDA
// =========================================================

async function loadPengumumanBeranda() {

    const container =
        document.getElementById(
            "pengumuman-beranda-container"
        );


    const button =
        document.getElementById(
            "btn-pengumuman-beranda"
        );


    if (!container) {

        return;

    }


    if (!window.supabaseClient) {

        console.error(
            "SUPABASE CLIENT TIDAK TERSEDIA"
        );


        container.innerHTML = `

            <h3
                class="text-xl font-bold text-red-500"
            >
                Gagal terhubung ke server
            </h3>

            <p
                class="text-slate-500 mt-1"
            >
                Pengumuman tidak dapat dimuat.
            </p>

        `;

        return;

    }


    try {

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

            .eq(
                "status",
                "published"
            )

            .order(
                "published_at",
                {
                    ascending: false
                }
            )

            .limit(1);


        if (error) {

            console.error(
                "GAGAL MEMUAT PENGUMUMAN:",
                error
            );


            container.innerHTML = `

                <h3
                    class="text-xl font-bold text-red-500"
                >
                    Gagal memuat pengumuman
                </h3>

                <p
                    class="text-slate-500 mt-1"
                >
                    Silakan coba lagi nanti.
                </p>

            `;

            return;

        }


        if (
            !data ||
            data.length === 0
        ) {

            container.innerHTML = `

                <h3
                    class="text-xl font-bold text-slate-800"
                >
                    Belum Ada Pengumuman
                </h3>

                <p
                    class="text-slate-600 mt-1"
                >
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


        const pengumuman =
            data[0];


        const title =
            pengumuman.title ||
            "Pengumuman Desa";


        const excerpt =
            pengumuman.excerpt ||
            "Informasi terbaru dari Pemerintah Desa Margamulya.";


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
                ${escapeHTML(
                    title
                )}
            </h3>


            <p
                class="text-slate-600 mt-1"
            >
                ${escapeHTML(
                    excerpt
                )}
            </p>

        `;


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

            <h3
                class="text-xl font-bold text-red-500"
            >
                Terjadi kesalahan
            </h3>

            <p
                class="text-slate-500 mt-1"
            >
                Pengumuman tidak dapat dimuat.
            </p>

        `;

    }

}