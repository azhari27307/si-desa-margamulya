/**
 * =========================================================
 * AGENDA DESA - SI-DESA MARGAMULYA
 * =========================================================
 * Menampilkan agenda desa dari Supabase
 *
 * Versi:
 * - Filter kategori tetap
 * - Semua kategori selalu ditampilkan
 * - Data waktu selalu diambil dari Supabase
 * - Agenda diurutkan berdasarkan tanggal dan waktu
 * - Kalender tetap aktif
 */

// =========================================================
// DATA GLOBAL
// =========================================================

let semuaAgenda = [];

let currentCalendarDate = new Date();

let activeFilter = 'Semua';


// =========================================================
// DAFTAR KATEGORI RESMI
// =========================================================
// Kategori ini mengikuti kategori yang tersedia
// pada halaman Admin Tambah Agenda.
//
// Walaupun belum ada agenda dalam kategori tertentu,
// kategori tetap akan ditampilkan di halaman publik.
//

const KATEGORI_AGENDA = [
    'Pemerintahan',
    'Masyarakat',
    'Pendidikan',
    'Kegiatan Desa',
    'Pertanian',
    'UMKM'
];

// =========================================================
// WARNA KATEGORI AGENDA
// =========================================================

function getCategoryColor(category) {

    const colors = {

        'Pemerintahan': '#2563EB',   // Biru
        'Masyarakat': '#EF4444',     // Merah
        'Pendidikan': '#8B5CF6',     // Ungu
        'Kegiatan Desa': '#16A34A',  // Hijau
        'Pertanian': '#CA8A04',      // Kuning
        'UMKM': '#EA580C'            // Oranye

    };

    return colors[
        String(category || '').trim()
    ] || '#64748B';

}
// =========================================================
// INITIALIZE
// =========================================================

document.addEventListener(
    'DOMContentLoaded',
    function () {

        loadAgenda();

        setupCalendarNavigation();

    }
);


// =========================================================
// LOAD DATA AGENDA DARI SUPABASE
// =========================================================

async function loadAgenda() {

    try {

        console.log(
            '========================================'
        );

        console.log(
            'MEMUAT AGENDA DARI SUPABASE...'
        );

        console.log(
            '========================================'
        );


        const {
            data,
            error
        } = await supabaseClient
            .from('agenda')
            .select('*')
            .order(
                'date',
                {
                    ascending: true
                }
            );


        // -------------------------------------------------
        // CEK ERROR
        // -------------------------------------------------

        if (error) {

            console.error(
                'GAGAL MEMUAT AGENDA:',
                error
            );

            throw error;

        }


        // -------------------------------------------------
        // SIMPAN DATA
        // -------------------------------------------------

        semuaAgenda =
            Array.isArray(data)
                ? data
                : [];


        console.log(
            'JUMLAH AGENDA:',
            semuaAgenda.length
        );


        console.log(
            'DATA AGENDA TERBARU DARI SUPABASE:',
            semuaAgenda
        );


        // -------------------------------------------------
        // DEBUG DATA WAKTU
        // -------------------------------------------------
        // Bagian ini berguna untuk memastikan waktu yang
        // diterima halaman publik memang waktu terbaru
        // dari database.

        semuaAgenda.forEach(
            function (agenda) {

                console.log(
                    'AGENDA:',
                    agenda.title,
                    '| Tanggal:',
                    agenda.date,
                    '| Waktu:',
                    agenda.time,
                    '| Kategori:',
                    agenda.category
                );

            }
        );


        // -------------------------------------------------
        // RENDER FILTER
        // -------------------------------------------------

        renderFilters();


        // -------------------------------------------------
        // RENDER AGENDA
        // -------------------------------------------------

        renderAgenda();


        // -------------------------------------------------
        // RENDER KALENDER
        // -------------------------------------------------

        renderCalendar();


    } catch (error) {

        console.error(
            'Gagal mengambil agenda:',
            error
        );

        showError();

    }

}


// =========================================================
// FILTER KATEGORI
// =========================================================

function renderFilters() {

    const container =
        document.getElementById(
            'filterContainer'
        );


    if (!container) {

        console.warn(
            'filterContainer tidak ditemukan.'
        );

        return;

    }


    // -----------------------------------------------------
    // KOSONGKAN CONTAINER
    // -----------------------------------------------------

    container.innerHTML = '';


    // -----------------------------------------------------
    // TOMBOL SEMUA AGENDA
    // -----------------------------------------------------

    const allButton =
        document.createElement(
            'button'
        );


    allButton.type = 'button';


    allButton.className =
        'filter-btn whitespace-nowrap px-5 py-2.5 font-medium rounded-xl transition-all';


    allButton.dataset.filter =
        'Semua';


    allButton.textContent =
        'Semua Agenda';


    container.appendChild(
        allButton
    );


    // -----------------------------------------------------
    // TOMBOL KATEGORI
    // -----------------------------------------------------
    // Berbeda dari kode sebelumnya:
    //
    // Jangan mengambil kategori berdasarkan data agenda.
    //
    // Gunakan KATEGORI_AGENDA sehingga semua kategori
    // selalu muncul di halaman publik.

    KATEGORI_AGENDA.forEach(
        function (category) {

            const button =
                document.createElement(
                    'button'
                );


            button.type = 'button';


            button.className =
                'filter-btn whitespace-nowrap px-5 py-2.5 font-medium rounded-xl transition-all';


            button.dataset.filter =
                category;


            button.textContent =
                category;


            container.appendChild(
                button
            );

        }
    );


    // -----------------------------------------------------
    // EVENT KLIK FILTER
    // -----------------------------------------------------

    container
        .querySelectorAll(
            '.filter-btn'
        )
        .forEach(
            function (button) {

                button.addEventListener(
                    'click',
                    function () {

                        activeFilter =
                            button.dataset.filter;


                        console.log(
                            'FILTER DIPILIH:',
                            activeFilter
                        );


                        updateFilterButtons();


                        renderAgenda();

                    }
                );

            }
        );


    // -----------------------------------------------------
    // UPDATE TAMPILAN BUTTON
    // -----------------------------------------------------

    updateFilterButtons();

}


// =========================================================
// UPDATE TAMPILAN TOMBOL FILTER
// =========================================================

function updateFilterButtons() {

    document
        .querySelectorAll(
            '.filter-btn'
        )
        .forEach(
            function (button) {

                const isActive =
                    button.dataset.filter ===
                    activeFilter;


                if (isActive) {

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

            }
        );

}


// =========================================================
// RENDER AGENDA
// =========================================================

function renderAgenda() {

    const featured =
        document.getElementById(
            'featuredAgenda'
        );


    const regular =
        document.getElementById(
            'regularAgenda'
        );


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


    // -----------------------------------------------------
    // VALIDASI ELEMENT
    // -----------------------------------------------------

    if (
        !featured ||
        !regular ||
        !featuredSection ||
        !regularSection ||
        !emptyState
    ) {

        console.error(
            'Elemen agenda tidak ditemukan di agenda.html'
        );

        return;

    }


    console.log(
        '========================================'
    );

    console.log(
        'RENDER AGENDA'
    );

    console.log(
        'FILTER:',
        activeFilter
    );

    console.log(
        '========================================'
    );


    // -----------------------------------------------------
    // 1. FILTER KATEGORI
    // -----------------------------------------------------

    let filteredAgenda =
        semuaAgenda.filter(
            function (item) {

                if (
                    activeFilter ===
                    'Semua'
                ) {

                    return true;

                }


                return String(
                    item.category || ''
                ).trim()
                ===
                String(
                    activeFilter
                ).trim();

            }
        );


    // -----------------------------------------------------
    // 2. FILTER TANGGAL
    // -----------------------------------------------------
    // Hanya tampilkan agenda hari ini dan mendatang.

    const today =
        getTodayString();


    filteredAgenda =
        filteredAgenda.filter(
            function (item) {

                if (!item.date) {

                    return false;

                }


                return (
                    String(
                        item.date
                    ).substring(0, 10)
                    >=
                    today
                );

            }
        );


    // -----------------------------------------------------
    // 3. URUTKAN TANGGAL DAN WAKTU
    // -----------------------------------------------------
    // Sebelumnya hanya berdasarkan tanggal.
    //
    // Sekarang:
    // tanggal sama -> urutkan berdasarkan waktu.

    filteredAgenda.sort(
        function (a, b) {

            const dateA =
                String(
                    a.date || ''
                ).substring(
                    0,
                    10
                );


            const dateB =
                String(
                    b.date || ''
                ).substring(
                    0,
                    10
                );


            // ---------------------------------------------
            // Bandingkan tanggal
            // ---------------------------------------------

            if (
                dateA < dateB
            ) {

                return -1;

            }


            if (
                dateA > dateB
            ) {

                return 1;

            }


            // ---------------------------------------------
            // Jika tanggal sama,
            // bandingkan waktu.
            // ---------------------------------------------

            const timeA =
                normalizeTime(
                    a.time
                );


            const timeB =
                normalizeTime(
                    b.time
                );


            if (
                timeA < timeB
            ) {

                return -1;

            }


            if (
                timeA > timeB
            ) {

                return 1;

            }


            // ---------------------------------------------
            // Jika tanggal dan waktu sama,
            // gunakan ID.
            // ---------------------------------------------

            const idA =
                Number(
                    a.id || 0
                );


            const idB =
                Number(
                    b.id || 0
                );


            return idA - idB;

        }
    );


    console.log(
        'HASIL AGENDA SETELAH FILTER:',
        filteredAgenda
    );


    // -----------------------------------------------------
    // 4. TIDAK ADA AGENDA
    // -----------------------------------------------------

    if (
        filteredAgenda.length === 0
    ) {

        featured.innerHTML =
            '';


        regular.innerHTML =
            '';


        featuredSection.classList.add(
            'hidden'
        );


        regularSection.classList.add(
            'hidden'
        );


        emptyState.classList.remove(
            'hidden'
        );


        emptyState.classList.add(
            'flex'
        );


        console.log(
            'Tidak ada agenda untuk:',
            activeFilter
        );


        return;

    }


    // -----------------------------------------------------
    // 5. ADA AGENDA
    // -----------------------------------------------------

    featuredSection.classList.remove(
        'hidden'
    );


    regularSection.classList.remove(
        'hidden'
    );


    emptyState.classList.add(
        'hidden'
    );


    emptyState.classList.remove(
        'flex'
    );


    // -----------------------------------------------------
    // 6. AGENDA TERDEKAT
    // -----------------------------------------------------

    const agendaTerdekat =
        filteredAgenda[0];


    featured.innerHTML =
        createFeaturedAgenda(
            agendaTerdekat
        );


    // -----------------------------------------------------
    // 7. AGENDA BERIKUTNYA
    // -----------------------------------------------------

    const agendaBerikutnya =
        filteredAgenda.slice(
            1
        );


    regular.innerHTML =
        agendaBerikutnya
            .map(
                function (agenda) {

                    return createRegularAgenda(
                        agenda
                    );

                }
            )
            .join('');


    console.log(
        'Agenda berhasil dirender.'
    );

}


// =========================================================
// FEATURED AGENDA
// =========================================================

function createFeaturedAgenda(
    agenda
) {

    const date =
        parseDateLocal(
            agenda.date
        );


    const month =
        date.toLocaleDateString(
            'id-ID',
            {
                month: 'long'
            }
        );


    const day =
        date.getDate();


    const year =
        date.getFullYear();


    // -----------------------------------------------------
    // DATA
    // -----------------------------------------------------

    const category =
        agenda.category ||
        'Agenda';


    const title =
        agenda.title ||
        'Tanpa Judul';


    const time =
        agenda.time ||
        'Waktu belum ditentukan';


    const location =
        agenda.location ||
        'Lokasi belum ditentukan';


    const description =
        agenda.description ||
        'Tidak ada deskripsi agenda.';


    // -----------------------------------------------------
    // HTML
    // -----------------------------------------------------

    return `

        <div
            class="news-card bg-gradient-to-br from-primary to-green-800 rounded-[2rem] p-1 shadow-xl shadow-primary/20 relative overflow-hidden group">

            <svg
                class="absolute right-0 bottom-0 text-white/10 w-64 h-64 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700"
                fill="currentColor"
                viewBox="0 0 100 100">

                <path
                    d="M50 0 L100 50 L50 100 L0 50 Z">
                </path>

            </svg>


            <div
                class="bg-white/95 backdrop-blur-sm rounded-[1.85rem] p-6 sm:p-8 flex flex-col md:flex-row gap-6 relative z-10">


                <!-- TANGGAL -->

                <div
                    class="bg-green-50 rounded-2xl p-4 text-center shrink-0 w-32 flex flex-col justify-center border border-green-100">

                    <span
                        class="text-green-600 font-bold uppercase tracking-wider text-sm mb-1">

                        ${escapeHTML(
                            month
                        )}

                    </span>


                    <span
                        class="text-4xl font-extrabold text-primary mb-1">

                        ${day}

                    </span>


                    <span
                        class="text-slate-500 font-medium text-sm">

                        ${year}

                    </span>

                </div>


                <!-- INFORMASI -->

                <div
                    class="flex-grow flex flex-col justify-center">


                    <!-- KATEGORI -->

                    <div
                        class="inline-flex items-center bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-md mb-3 self-start">

                        ${escapeHTML(
                            category
                        )}

                    </div>


                    <!-- JUDUL -->

                    <h3
                        class="news-title text-2xl font-bold text-slate-800 mb-2">

                        ${escapeHTML(
                            title
                        )}

                    </h3>


                    <!-- WAKTU & LOKASI -->

                    <div
                        class="flex flex-col sm:flex-row gap-3 sm:gap-6 text-sm text-slate-600 font-medium mb-4">


                        <!-- WAKTU -->

                        <div
                            class="flex items-center gap-2">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-4 w-4 text-primary"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">

                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z">
                                </path>

                            </svg>


                            <span>

                                ${escapeHTML(
                                    time
                                )}

                            </span>

                        </div>


                        <!-- LOKASI -->

                        <div
                            class="flex items-center gap-2">

                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-4 w-4 text-primary"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor">

                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z">
                                </path>

                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z">
                                </path>

                            </svg>


                            <span>

                                ${escapeHTML(
                                    location
                                )}

                            </span>

                        </div>

                    </div>


                    <!-- DESKRIPSI -->

                    <p
                        class="news-desc text-slate-600 mb-5 leading-relaxed">

                        ${escapeHTML(
                            description
                        )}

                    </p>


                </div>

            </div>

        </div>

    `;

}


// =========================================================
// REGULAR AGENDA
// =========================================================

function createRegularAgenda(
    agenda
) {

    const date =
        parseDateLocal(
            agenda.date
        );


    const month =
        date.toLocaleDateString(
            'id-ID',
            {
                month: 'short'
            }
        );


    const day =
        String(
            date.getDate()
        ).padStart(
            2,
            '0'
        );


    const category =
        agenda.category ||
        'Agenda';


    const title =
        agenda.title ||
        'Tanpa Judul';


    const time =
        agenda.time ||
        'Waktu belum ditentukan';


    const location =
        agenda.location ||
        'Lokasi belum ditentukan';


    const description =
        agenda.description ||
        '';


    return `

        <div
            class="news-card bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex gap-5 group">


            <!-- TANGGAL -->

            <div
                class="w-20 shrink-0 text-center flex flex-col justify-center border-r border-slate-100 pr-5">

                <span
                    class="text-slate-400 font-bold uppercase text-xs mb-1">

                    ${escapeHTML(
                        month
                    )}

                </span>


                <span
                    class="text-3xl font-extrabold text-slate-800 group-hover:text-primary transition-colors">

                    ${day}

                </span>

            </div>


            <!-- INFORMASI -->

            <div
                class="flex-grow py-1">


                <!-- KATEGORI -->

                <span
                    class="text-xs font-bold text-primary bg-primary/10 px-2 py-1 rounded mb-2 inline-block">

                    ${escapeHTML(
                        category
                    )}

                </span>


                <!-- JUDUL -->

                <h4
                    class="news-title text-lg font-bold text-slate-800 mb-1 group-hover:text-primary transition-colors">

                    ${escapeHTML(
                        title
                    )}

                </h4>


                <!-- WAKTU & LOKASI -->

                <div
                    class="flex flex-wrap gap-4 text-xs text-slate-500 font-medium mb-2">


                    <!-- WAKTU -->

                    <div
                        class="flex items-center gap-1.5">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-3 w-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">

                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z">
                            </path>

                        </svg>


                        <span>

                            ${escapeHTML(
                                time
                            )}

                        </span>

                    </div>


                    <!-- LOKASI -->

                    <div
                        class="flex items-center gap-1.5">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            class="h-3 w-3"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor">

                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M17.657 16.657L13.414 20.9a8 8 0 1111.314 0z">
                            </path>

                        </svg>


                        <span>

                            ${escapeHTML(
                                location
                            )}

                        </span>

                    </div>

                </div>


                <!-- DESKRIPSI -->

                <p
                    class="news-desc text-sm text-slate-600 line-clamp-1">

                    ${escapeHTML(
                        description
                    )}

                </p>

            </div>

        </div>

    `;

}


// =========================================================
// CALENDAR
// =========================================================

function renderCalendar() {

    const grid =
        document.getElementById(
            'calendarGrid'
        );


    const monthLabel =
        document.getElementById(
            'calendarMonth'
        );


    if (
        !grid ||
        !monthLabel
    ) {

        return;

    }


    const year =
        currentCalendarDate.getFullYear();


    const month =
        currentCalendarDate.getMonth();


    const monthName =
        currentCalendarDate.toLocaleDateString(
            'id-ID',
            {
                month: 'long'
            }
        );


    monthLabel.textContent =
        capitalize(
            monthName
        ) +
        ' ' +
        year;


    // -----------------------------------------------------
    // HARI PERTAMA BULAN
    // -----------------------------------------------------

    const firstDay =
        new Date(
            year,
            month,
            1
        ).getDay();


    // Kalender dimulai Senin

    const startOffset =
        firstDay === 0
            ? 6
            : firstDay - 1;


    // -----------------------------------------------------
    // JUMLAH HARI
    // -----------------------------------------------------

    const daysInMonth =
        new Date(
            year,
            month + 1,
            0
        ).getDate();


    grid.innerHTML = '';


    // -----------------------------------------------------
    // HARI KOSONG
    // -----------------------------------------------------

    for (
        let i = 0;
        i < startOffset;
        i++
    ) {

        const empty =
            document.createElement(
                'div'
            );


        empty.className =
            'py-2 text-slate-300';


        grid.appendChild(
            empty
        );

    }


    // -----------------------------------------------------
    // TANGGAL
    // -----------------------------------------------------

    for (
        let day = 1;
        day <= daysInMonth;
        day++
    ) {

        const cell =
            document.createElement(
                'div'
            );


        const dateString =
            year +
            '-' +
            String(
                month + 1
            ).padStart(
                2,
                '0'
            ) +
            '-' +
            String(
                day
            ).padStart(
                2,
                '0'
            );


        const agendaPadaTanggal =
            semuaAgenda.filter(
                function (item) {

                    return String(
                        item.date || ''
                    ).substring(
                        0,
                        10
                    ) ===
                    dateString;

                }
            );


        const isToday =
            dateString ===
            getTodayString();


        const isSunday =
            new Date(
                year,
                month,
                day
            ).getDay() === 0;


        cell.className =
            'py-2 font-medium cursor-pointer rounded-lg relative transition-colors ' +
            (
                isSunday
                    ? 'text-rose-500'
                    : 'text-slate-700'
            ) +
            ' hover:bg-slate-100';


        // -------------------------------------------------
        // HARI INI
        // -------------------------------------------------

        if (isToday) {

            cell.classList.add(
                'bg-primary',
                'text-white',
                'font-bold',
                'shadow-md'
            );

        }


        cell.textContent =
            day;


       // -------------------------------------------------
// ADA AGENDA
// -------------------------------------------------

if (agendaPadaTanggal.length > 0) {

    // Ambil kategori unik pada tanggal tersebut
    const kategoriPadaTanggal = [
        ...new Set(
            agendaPadaTanggal
                .map(function (agenda) {
                    return String(
                        agenda.category || ''
                    ).trim();
                })
                .filter(function (category) {
                    return category !== '';
                })
        )
    ];


    // =================================================
    // JIKA HANYA ADA 1 KATEGORI
    // =================================================

    if (kategoriPadaTanggal.length === 1) {

        const color =
            getCategoryColor(
                kategoriPadaTanggal[0]
            );


        // Jika bukan hari ini,
        // tanggal diberi warna sesuai kategori
        if (!isToday) {

            cell.style.backgroundColor =
                color;

            cell.style.color =
                '#FFFFFF';

            cell.style.fontWeight =
                '700';

            cell.style.boxShadow =
                '0 3px 8px rgba(0,0,0,0.15)';

        }


        // Titik kecil di bawah tanggal
        const dot =
            document.createElement(
                'span'
            );

        dot.className =
            'absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full';

        cell.appendChild(
            dot
        );

    }


    // =================================================
    // JIKA ADA BEBERAPA KATEGORI
    // =================================================

    if (kategoriPadaTanggal.length > 1) {

        const dotsContainer =
            document.createElement(
                'div'
            );

        dotsContainer.className =
            'absolute bottom-1 left-1/2 transform -translate-x-1/2 flex gap-0.5';


        kategoriPadaTanggal.forEach(
            function (category) {

                const dot =
                    document.createElement(
                        'span'
                    );


                dot.className =
                    'w-1.5 h-1.5 rounded-full';


                dot.style.backgroundColor =
                    getCategoryColor(
                        category
                    );


                dot.title =
                    category;


                dotsContainer.appendChild(
                    dot
                );

            }
        );


        cell.appendChild(
            dotsContainer
        );

    }


    // =================================================
    // TOOLTIP
    // =================================================

    cell.title =
        agendaPadaTanggal
            .map(function (agenda) {

                return (
                    (agenda.category
                        ? agenda.category + ' - '
                        : '') +
                    (agenda.title || 'Agenda')
                );

            })
            .join('\n');

}


        // -------------------------------------------------
        // KLIK TANGGAL
        // -------------------------------------------------

        cell.addEventListener(
            'click',
            function () {

                if (
                    agendaPadaTanggal.length > 0
                ) {

                    showAgendaByDate(
                        dateString
                    );

                }

            }
        );


        grid.appendChild(
            cell
        );

    }


    // -----------------------------------------------------
    // LEGEND
    // -----------------------------------------------------

    renderCalendarLegend();

}


// =========================================================
// KLIK TANGGAL KALENDER
// =========================================================

function showAgendaByDate(
    dateString
) {

    let agenda =
        semuaAgenda.filter(
            function (item) {

                return String(
                    item.date || ''
                ).substring(
                    0,
                    10
                ) ===
                dateString;

            }
        );


    if (
        !agenda.length
    ) {

        return;

    }


    // -----------------------------------------------------
    // URUTKAN BERDASARKAN WAKTU
    // -----------------------------------------------------

    agenda.sort(
        function (a, b) {

            const timeA =
                normalizeTime(
                    a.time
                );


            const timeB =
                normalizeTime(
                    b.time
                );


            return timeA.localeCompare(
                timeB
            );

        }
    );


    const featured =
        document.getElementById(
            'featuredAgenda'
        );


    const regular =
        document.getElementById(
            'regularAgenda'
        );


    if (
        !featured ||
        !regular
    ) {

        return;

    }


    // -----------------------------------------------------
    // SECTION
    // -----------------------------------------------------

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
        featuredSection
    ) {

        featuredSection.classList.remove(
            'hidden'
        );

    }


    if (
        regularSection
    ) {

        regularSection.classList.remove(
            'hidden'
        );

    }


    if (
        emptyState
    ) {

        emptyState.classList.add(
            'hidden'
        );

        emptyState.classList.remove(
            'flex'
        );

    }


    // -----------------------------------------------------
    // TAMPILKAN
    // -----------------------------------------------------

    featured.innerHTML =
        createFeaturedAgenda(
            agenda[0]
        );


    regular.innerHTML =
        agenda
            .slice(1)
            .map(
                function (item) {

                    return createRegularAgenda(
                        item
                    );

                }
            )
            .join('');


    // -----------------------------------------------------
    // SCROLL
    // -----------------------------------------------------

    if (
        featuredSection
    ) {

        featuredSection.scrollIntoView(
            {
                behavior: 'smooth',
                block: 'start'
            }
        );

    }

}


// =========================================================
// CALENDAR LEGEND
// =========================================================

function renderCalendarLegend() {

    const legend =
        document.getElementById(
            'calendarLegend'
        );


    if (!legend) {

        return;

    }


    let html = '';


    // =================================================
    // HARI INI
    // =================================================

    html += `

        <div class="flex items-center gap-3 mb-3">

            <span
                class="w-3.5 h-3.5 rounded-full border-2 border-primary bg-white shrink-0">
            </span>

            <div>

                <span class="text-slate-700 font-medium">
                    Hari ini
                </span>

            </div>

        </div>

    `;


    // =================================================
    // PEMISAH
    // =================================================

    html += `

        <div class="border-t border-slate-100 my-3"></div>

    `;


    // =================================================
    // KATEGORI
    // =================================================

    KATEGORI_AGENDA.forEach(
        function (category) {

            const color =
                getCategoryColor(
                    category
                );


            html += `

                <div class="flex items-center gap-3">

                    <span
                        class="w-3.5 h-3.5 rounded-full shrink-0"
                        style="background-color: ${color};">
                    </span>

                    <span class="text-slate-600">
                        ${escapeHTML(category)}
                    </span>

                </div>

            `;

        }
    );


    legend.innerHTML =
        html;

}


// =========================================================
// NAVIGASI BULAN
// =========================================================

function setupCalendarNavigation() {

    const prev =
        document.getElementById(
            'prevMonth'
        );


    const next =
        document.getElementById(
            'nextMonth'
        );


    // -----------------------------------------------------
    // BULAN SEBELUMNYA
    // -----------------------------------------------------

    if (prev) {

        prev.addEventListener(
            'click',
            function () {

                currentCalendarDate.setMonth(
                    currentCalendarDate.getMonth() - 1
                );


                renderCalendar();

            }
        );

    }


    // -----------------------------------------------------
    // BULAN BERIKUTNYA
    // -----------------------------------------------------

    if (next) {

        next.addEventListener(
            'click',
            function () {

                currentCalendarDate.setMonth(
                    currentCalendarDate.getMonth() + 1
                );


                renderCalendar();

            }
        );

    }

}


// =========================================================
// RESET FILTER
// =========================================================

document.addEventListener(
    'click',
    function (event) {

        const resetButton =
            event.target.closest(
                '#resetFilterBtn'
            );


        if (!resetButton) {

            return;

        }


        activeFilter =
            'Semua';


        updateFilterButtons();


        renderAgenda();

    }
);


// =========================================================
// NORMALIZE TIME
// =========================================================
// Digunakan untuk mengurutkan agenda berdasarkan jam.
//
// Contoh:
// 07:00 - Selesai
// 08:00 - Selesai
// 13:00 WIB
//
// akan diambil angka jamnya untuk pengurutan.

function normalizeTime(
    time
) {

    if (
        !time
    ) {

        return '99:99';

    }


    const value =
        String(
            time
        )
        .trim()
        .toLowerCase();


    // -----------------------------------------------------
    // Cari pola HH:MM
    // -----------------------------------------------------

    const match =
        value.match(
            /(\d{1,2})\s*:\s*(\d{2})/
        );


    if (
        !match
    ) {

        return '99:99';

    }


    const hour =
        String(
            parseInt(
                match[1],
                10
            )
        ).padStart(
            2,
            '0'
        );


    const minute =
        String(
            parseInt(
                match[2],
                10
            )
        ).padStart(
            2,
            '0'
        );


    return (
        hour +
        ':' +
        minute
    );

}


// =========================================================
// PARSE DATE LOCAL
// =========================================================

function parseDateLocal(
    dateString
) {

    if (
        !dateString
    ) {

        return new Date();

    }


    const parts =
        String(
            dateString
        )
        .substring(
            0,
            10
        )
        .split(
            '-'
        )
        .map(
            Number
        );


    if (
        parts.length !== 3 ||
        parts.some(
            isNaN
        )
    ) {

        return new Date();

    }


    return new Date(
        parts[0],
        parts[1] - 1,
        parts[2]
    );

}


// =========================================================
// MENDAPATKAN TANGGAL HARI INI
// =========================================================
// Format:
// YYYY-MM-DD

function getTodayString() {

    const today =
        new Date();


    return (
        today.getFullYear() +
        '-' +
        String(
            today.getMonth() + 1
        ).padStart(
            2,
            '0'
        ) +
        '-' +
        String(
            today.getDate()
        ).padStart(
            2,
            '0'
        )
    );

}


// =========================================================
// CAPITALIZE
// =========================================================

function capitalize(
    text
) {

    if (
        !text
    ) {

        return '';

    }


    return (
        text.charAt(0).toUpperCase() +
        text.slice(1)
    );

}


// =========================================================
// ESCAPE HTML
// =========================================================
// Mencegah HTML injection.

function escapeHTML(
    text
) {

    const div =
        document.createElement(
            'div'
        );


    div.textContent =
        text == null
            ? ''
            : String(text);


    return div.innerHTML;

}


// =========================================================
// ERROR STATE
// =========================================================

function showError() {

    const featured =
        document.getElementById(
            'featuredAgenda'
        );


    const regular =
        document.getElementById(
            'regularAgenda'
        );


    if (
        featured
    ) {

        featured.innerHTML = `

            <div
                class="bg-red-50 border border-red-100 rounded-2xl p-6 text-red-600">

                Gagal memuat agenda desa.

            </div>

        `;

    }


    if (
        regular
    ) {

        regular.innerHTML =
            '';

    }


    // -----------------------------------------------------
    // Sembunyikan empty state
    // -----------------------------------------------------
    // Error berbeda dengan tidak adanya agenda.

    const emptyState =
        document.getElementById(
            'emptyState'
        );


    if (
        emptyState
    ) {

        emptyState.classList.add(
            'hidden'
        );


        emptyState.classList.remove(
            'flex'
        );

    }

}