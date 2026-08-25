/**
 * =========================================================
 * DETAIL BERITA - SI-DESA MARGAMULYA
 * =========================================================
 * Mengambil satu berita berdasarkan slug dari URL
 * Mengambil berita terkait dari Supabase
 * =========================================================
 */

(function () {

    console.log("Detail berita: inisialisasi...");


    /**
     * =========================================================
     * GET SLUG
     * =========================================================
     */

    function getDetailSlug() {

        const params = new URLSearchParams(
            window.location.search
        );

        return params.get("slug");

    }


    /**
     * =========================================================
     * ESCAPE HTML
     * =========================================================
     */

    function escapeHTML(text) {

        const div = document.createElement("div");

        div.textContent =
            text == null ? "" : String(text);

        return div.innerHTML;

    }


    /**
     * =========================================================
     * FORMAT TANGGAL
     * =========================================================
     */

    function formatDetailDate(date) {

        if (!date) {
            return "-";
        }

        const dateObj = new Date(date);

        if (isNaN(dateObj.getTime())) {
            return "-";
        }

        return dateObj.toLocaleDateString(
            "id-ID",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    }


    /**
     * =========================================================
     * LOADING
     * =========================================================
     */

    function showDetailLoading() {

        const container =
            document.getElementById("berita-container");

        if (!container) {
            console.error(
                "Container berita-container tidak ditemukan."
            );
            return;
        }

        container.innerHTML = `
            <div class="animate-pulse">

                <div class="flex gap-4 mb-6">

                    <div class="h-6 w-24 bg-slate-200 rounded"></div>

                    <div class="h-6 w-32 bg-slate-200 rounded"></div>

                    <div class="h-6 w-32 bg-slate-200 rounded"></div>

                </div>

                <div class="h-12 w-3/4 bg-slate-200 rounded mb-8"></div>

                <div class="h-[300px] md:h-[450px]
                    w-full bg-slate-200 rounded-2xl mb-10">
                </div>

                <div class="space-y-4">

                    <div class="h-4 bg-slate-200 rounded w-full"></div>

                    <div class="h-4 bg-slate-200 rounded w-5/6"></div>

                    <div class="h-4 bg-slate-200 rounded w-4/6"></div>

                    <div class="h-4 bg-slate-200 rounded w-full"></div>

                </div>

            </div>
        `;

    }


    /**
     * =========================================================
     * ERROR
     * =========================================================
     */

    function showDetailError(message) {

        console.error(
            "Detail berita error:",
            message
        );

        const container =
            document.getElementById("berita-container");

        if (!container) {
            return;
        }

        container.innerHTML = `
            <div class="text-center py-20">

                <div class="w-16 h-16 bg-red-100
                    text-red-500 rounded-full
                    flex items-center justify-center
                    mx-auto mb-4">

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
                            d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />

                    </svg>

                </div>

                <h2 class="text-2xl font-bold text-slate-800 mb-2">
                    Gagal mengambil data berita.
                </h2>

                <p class="text-slate-500 mb-6">
                    Terjadi kesalahan saat memuat berita.
                </p>

                <button
                    id="retryDetailBtn"
                    class="inline-flex bg-primary
                    hover:bg-green-800 text-white
                    px-6 py-3 rounded-xl
                    font-semibold transition-all
                    shadow-lg shadow-primary/30">

                    Coba Lagi

                </button>

            </div>
        `;

        const retryButton =
            document.getElementById("retryDetailBtn");

        if (retryButton) {

            retryButton.addEventListener(
                "click",
                loadDetailBerita
            );

        }

    }


    /**
     * =========================================================
     * 404
     * =========================================================
     */

    function showDetail404() {

        const container =
            document.getElementById("berita-container");

        if (!container) {
            return;
        }

        container.innerHTML = `
            <div class="text-center py-20">

                <h1 class="text-6xl font-extrabold
                    text-slate-200 mb-4">

                    404

                </h1>

                <h2 class="text-2xl font-bold
                    text-slate-800 mb-4">

                    Berita tidak ditemukan.

                </h2>

                <p class="text-slate-500 mb-8">

                    Maaf, berita yang Anda cari
                    tidak ditemukan atau sudah dihapus.

                </p>

                <a
                    href="informasi.html"
                    class="inline-flex
                    bg-primary hover:bg-green-800
                    text-white px-6 py-3
                    rounded-xl font-semibold
                    transition-all
                    shadow-lg shadow-primary/30">

                    Kembali ke Daftar Berita

                </a>

            </div>
        `;

        document.title =
            "Berita Tidak Ditemukan - SI-DESA Margamulya";


        const breadcrumb =
            document.getElementById("breadcrumb-title");

        if (breadcrumb) {

            breadcrumb.textContent =
                "Tidak Ditemukan";

        }

    }


    /**
     * =========================================================
     * FORMAT CONTENT
     * =========================================================
     */

    function formatDetailContent(content) {

        if (!content) {

            return `
                <p>
                    Belum ada isi berita.
                </p>
            `;

        }

        /*
         * Jika content berupa HTML,
         * kita tampilkan sebagai HTML.
         *
         * Jika content hanya teks biasa,
         * tetap akan ditampilkan dengan aman.
         */

        const text =
            String(content);

        /*
         * Deteksi apakah content
         * kemungkinan berisi HTML.
         */

        if (
            text.includes("<p>") ||
            text.includes("<h") ||
            text.includes("<br") ||
            text.includes("<strong>") ||
            text.includes("<ul>") ||
            text.includes("<ol>")
        ) {

            return text;

        }


        /*
         * Jika hanya teks biasa,
         * pisahkan berdasarkan enter.
         */

        return text
            .split(/\r?\n/)
            .filter(
                paragraph =>
                    paragraph.trim() !== ""
            )
            .map(
                paragraph => `
                    <p>
                        ${escapeHTML(
                            paragraph.trim()
                        )}
                    </p>
                `
            )
            .join("");

    }


    /**
     * =========================================================
     * RENDER DETAIL BERITA
     * =========================================================
     */

    function renderDetailBerita(berita) {

        const container =
            document.getElementById("berita-container");

        if (!container) {

            console.error(
                "berita-container tidak ditemukan."
            );

            return;

        }


        const title =
            berita.title ||
            "Judul tidak tersedia";


        const category =
            berita.category ||
            "Berita";


        const author =
            berita.author ||
            "Admin Desa Margamulya";


        const date =
            formatDetailDate(
                berita.published_at
            );


        const image =
            berita.image_url &&
            String(berita.image_url).trim() !== ""
                ? berita.image_url
                : "https://picsum.photos/1200/700";


        const content =
            formatDetailContent(
                berita.content
            );


        /**
         * TITLE BROWSER
         */

        document.title =
            `${title} | SI-DESA Margamulya`;


        /**
         * BREADCRUMB
         */

        const breadcrumb =
            document.getElementById(
                "breadcrumb-title"
            );

        if (breadcrumb) {

            breadcrumb.textContent =
                title;

        }


        /**
         * RENDER
         */

        container.innerHTML = `

            <header class="mb-10">

                <div class="flex flex-wrap
                    items-center gap-4 mb-4">

                    <span
                        class="bg-primary/10
                        text-primary text-xs
                        font-bold px-3 py-1.5
                        rounded-md uppercase
                        tracking-wider">

                        ${escapeHTML(category)}

                    </span>


                    <div
                        class="flex items-center gap-2
                        text-sm text-slate-500
                        font-medium">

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

                        ${date}

                    </div>


                    <div
                        class="flex items-center gap-2
                        text-sm text-slate-500
                        font-medium">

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
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />

                        </svg>

                        ${escapeHTML(author)}

                    </div>

                </div>


                <h1
                    class="text-3xl md:text-4xl
                    lg:text-5xl font-extrabold
                    text-slate-800 leading-tight
                    mb-8">

                    ${escapeHTML(title)}

                </h1>


                <div
                    class="relative w-full
                    h-[300px] md:h-[450px]
                    rounded-2xl overflow-hidden mb-4">

                    <img
                        src="${escapeHTML(image)}"
                        alt="${escapeHTML(title)}"
                        class="w-full h-full object-cover">

                </div>

            </header>


            <article
                class="text-lg text-slate-700
                leading-relaxed space-y-6">

                ${content}

            </article>


            <hr class="my-10 border-slate-200">


            <div
                class="flex flex-col
                sm:flex-row justify-between
                items-center gap-6">

                <a
                    href="informasi.html"
                    class="inline-flex items-center
                    gap-2 text-primary
                    font-semibold
                    hover:text-green-800
                    transition-colors">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor">

                        <path
                            fill-rule="evenodd"
                            d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                            clip-rule="evenodd"
                        />

                    </svg>

                    Kembali ke Daftar Berita

                </a>


                <div
                    class="flex items-center gap-4">

                    <span
                        class="text-slate-500
                        font-medium text-sm">

                        Bagikan:

                    </span>


                    <div class="flex gap-2">

                        <button
                            id="shareWhatsApp"
                            class="w-10 h-10
                            rounded-full bg-green-100
                            text-green-600
                            flex items-center
                            justify-center
                            hover:bg-green-600
                            hover:text-white
                            transition-colors">

                            WA

                        </button>


                        <button
                            id="shareFacebook"
                            class="w-10 h-10
                            rounded-full bg-blue-100
                            text-blue-600
                            flex items-center
                            justify-center
                            hover:bg-blue-600
                            hover:text-white
                            transition-colors">

                            F

                        </button>


                        <button
                            id="copyDetailLink"
                            class="w-10 h-10
                            rounded-full bg-slate-100
                            text-slate-600
                            flex items-center
                            justify-center
                            hover:bg-slate-600
                            hover:text-white
                            transition-colors">

                            🔗

                        </button>

                    </div>

                </div>

            </div>
        `;


        /**
         * =====================================================
         * SHARE BUTTON
         * =====================================================
         */

        const currentURL =
            window.location.href;


        const whatsapp =
            document.getElementById(
                "shareWhatsApp"
            );

        if (whatsapp) {

            whatsapp.addEventListener(
                "click",
                function () {

                    const url =
                        "https://wa.me/?text=" +
                        encodeURIComponent(
                            title +
                            "\n\n" +
                            currentURL
                        );

                    window.open(
                        url,
                        "_blank"
                    );

                }
            );

        }


        const facebook =
            document.getElementById(
                "shareFacebook"
            );

        if (facebook) {

            facebook.addEventListener(
                "click",
                function () {

                    const url =
                        "https://www.facebook.com/sharer/sharer.php?u=" +
                        encodeURIComponent(
                            currentURL
                        );

                    window.open(
                        url,
                        "_blank"
                    );

                }
            );

        }


        const copyButton =
            document.getElementById(
                "copyDetailLink"
            );

        if (copyButton) {

            copyButton.addEventListener(
                "click",
                async function () {

                    try {

                        await navigator.clipboard.writeText(
                            currentURL
                        );

                        alert(
                            "Tautan berita berhasil disalin."
                        );

                    } catch (error) {

                        console.error(
                            "Gagal menyalin link:",
                            error
                        );

                    }

                }
            );

        }

    }


    /**
     * =========================================================
     * RENDER BERITA TERKAIT
     * =========================================================
     */

    function renderDetailRelated(relatedNews) {

        const container =
            document.getElementById(
                "related-news-container"
            );

        if (!container) {
            return;
        }


        if (
            !relatedNews ||
            relatedNews.length === 0
        ) {

            container.innerHTML = `
                <p class="text-sm text-slate-500 italic">
                    Tidak ada berita terkait.
                </p>
            `;

            return;

        }


        container.innerHTML =
            relatedNews
                .map(function (berita) {

                    const title =
                        berita.title ||
                        "Judul tidak tersedia";


                    const image =
                        berita.image_url &&
                        String(
                            berita.image_url
                        ).trim() !== ""
                            ? berita.image_url
                            : "https://picsum.photos/200/200";


                    const date =
                        formatDetailDate(
                            berita.published_at
                        );


                    return `

                        <a
                            href="detail-berita.html?slug=${encodeURIComponent(
                                berita.slug
                            )}"
                            class="group flex gap-4 items-center">

                            <div
                                class="w-24 h-20
                                rounded-xl overflow-hidden
                                shrink-0">

                                <img
                                    src="${escapeHTML(image)}"
                                    alt="${escapeHTML(title)}"
                                    class="w-full h-full
                                    object-cover
                                    transform
                                    group-hover:scale-110
                                    transition-transform
                                    duration-500">

                            </div>


                            <div>

                                <h5
                                    class="font-bold text-sm
                                    text-slate-800
                                    line-clamp-2
                                    leading-tight
                                    group-hover:text-primary
                                    transition-colors">

                                    ${escapeHTML(title)}

                                </h5>


                                <p
                                    class="text-xs
                                    text-slate-400 mt-1">

                                    ${date}

                                </p>

                            </div>

                        </a>

                    `;

                })
                .join("");

    }


    /**
     * =========================================================
     * LOAD DETAIL BERITA
     * =========================================================
     */

    async function loadDetailBerita() {

        console.log(
            "Detail berita: mulai mengambil data..."
        );


        /**
         * Pastikan Supabase tersedia
         */

        if (
            typeof window.supabaseClient ===
            "undefined"
        ) {

            showDetailError(
                "supabaseClient tidak ditemukan."
            );

            return;

        }


        /**
         * Ambil slug
         */

        const slug =
            getDetailSlug();


        console.log(
            "Slug berita:",
            slug
        );


        if (!slug) {

            showDetail404();

            return;

        }


        showDetailLoading();


        try {

            /**
             * =================================================
             * BERITA UTAMA
             * =================================================
             */

            console.log(
                "Mengambil berita utama dari Supabase..."
            );


            const {
                data: berita,
                error: beritaError
            } = await window.supabaseClient

                .from("berita")

                .select("*")

                .eq(
                    "slug",
                    slug
                )

                .maybeSingle();


            console.log(
                "Data berita:",
                berita
            );


            if (beritaError) {

                console.error(
                    "Supabase Error:",
                    beritaError
                );

                showDetailError(
                    beritaError.message
                );

                return;

            }


            if (!berita) {

                console.warn(
                    "Berita tidak ditemukan untuk slug:",
                    slug
                );

                showDetail404();

                return;

            }


            /**
             * Render berita utama
             */

            renderDetailBerita(
                berita
            );


            /**
             * =================================================
             * BERITA TERKAIT
             * =================================================
             */

            console.log(
                "Mengambil berita terkait..."
            );


            const {
                data: relatedNews,
                error: relatedError
            } = await window.supabaseClient

                .from("berita")

                .select(
                    "title, slug, image_url, published_at"
                )

                .neq(
                    "slug",
                    slug
                )

                .order(
                    "published_at",
                    {
                        ascending: false
                    }
                )

                .limit(3);


            if (relatedError) {

                console.error(
                    "Error berita terkait:",
                    relatedError
                );

                renderDetailRelated([]);

            } else {

                console.log(
                    "Berita terkait:",
                    relatedNews
                );

                renderDetailRelated(
                    relatedNews
                );

            }


        } catch (error) {

            console.error(
                "Unexpected Detail Error:",
                error
            );

            showDetailError(
                error.message ||
                "Terjadi kesalahan."
            );

        }

    }


    /**
     * =========================================================
     * INITIALIZE
     * =========================================================
     */

    document.addEventListener(
        "DOMContentLoaded",
        function () {

            console.log(
                "Detail berita: DOM siap."
            );


            loadDetailBerita();

        }
    );


})();