/**
 * admin/assets/js/dashboard.js
 * Dashboard SI-DESA Margamulya
 *
 * Mengambil data langsung dari Supabase.
 */

document.addEventListener('DOMContentLoaded', () => {
    initDashboard();
});


/* =====================================================
   KONFIGURASI TABEL
   ===================================================== */

const DASHBOARD_TABLES = {
    berita: 'berita',
    pengumuman: 'pengumuman',
    agenda: 'agenda',
    galeri: 'galeri'
};


/* =====================================================
   INISIALISASI DASHBOARD
   ===================================================== */

async function initDashboard() {

    if (typeof supabaseClient === 'undefined') {
        console.error(
            'supabaseClient tidak ditemukan. Pastikan supabase.js dimuat sebelum dashboard.js.'
        );

        showDashboardError(
            'Koneksi database belum tersedia.'
        );

        return;
    }

    try {

        // Ambil semua data secara bersamaan
        const [
            berita,
            pengumuman,
            agenda,
            galeri
        ] = await Promise.all([
            getTableData(DASHBOARD_TABLES.berita),
            getTableData(DASHBOARD_TABLES.pengumuman),
            getTableData(DASHBOARD_TABLES.agenda),
            getTableData(DASHBOARD_TABLES.galeri)
        ]);


        /* =============================================
           HITUNG STATISTIK
           ============================================= */

        const totalBerita =
            berita.length;

        const totalPengumumanAktif =
            countActiveData(pengumuman);

        const totalAgendaMendatang =
            countUpcomingAgenda(agenda);

        const totalGaleri =
            galeri.length;


        /* =============================================
           TAMPILKAN STATISTIK
           ============================================= */

        updateStat(
            'stat-total-berita',
            totalBerita
        );

        updateStat(
            'stat-pengumuman',
            totalPengumumanAktif
        );

        updateStat(
            'stat-agenda',
            totalAgendaMendatang
        );

        updateStat(
            'stat-galeri',
            totalGaleri
        );


        /* =============================================
           BERITA TERBARU
           ============================================= */

        renderLatestNews(berita);


        /* =============================================
           AKTIVITAS SISTEM
           ============================================= */

        renderSystemActivity(
            berita,
            pengumuman,
            agenda,
            galeri
        );

    } catch (error) {

        console.error(
            'Gagal memuat Dashboard:',
            error
        );

        showDashboardError(
            'Gagal mengambil data dari database.'
        );
    }
}


/* =====================================================
   AMBIL DATA TABEL
   ===================================================== */

async function getTableData(tableName) {

    try {

        const {
            data,
            error
        } = await supabaseClient
            .from(tableName)
            .select('*');

        if (error) {

            console.error(
                `Gagal mengambil tabel ${tableName}:`,
                error
            );

            return [];
        }

        return data || [];

    } catch (error) {

        console.error(
            `Error tabel ${tableName}:`,
            error
        );

        return [];
    }
}


/* =====================================================
   UPDATE STATISTIK
   ===================================================== */

function updateStat(elementId, value) {

    const element =
        document.getElementById(elementId);

    if (!element) return;

    element.textContent =
        Number(value).toLocaleString('id-ID');
}


/* =====================================================
   CEK STATUS AKTIF
   ===================================================== */

function countActiveData(data) {

    if (!Array.isArray(data)) {
        return 0;
    }

    if (data.length === 0) {
        return 0;
    }


    /*
     * Cari apakah tabel mempunyai kolom status.
     */

    const sample =
        data[0];

    const statusKey =
        findKey(
            sample,
            [
                'status',
                'status_publikasi',
                'publish_status',
                'state'
            ]
        );


    /*
     * Jika tidak ada kolom status,
     * anggap semua data sebagai aktif.
     */

    if (!statusKey) {
        return data.length;
    }


    return data.filter(item => {

        const status =
            String(
                item[statusKey] ?? ''
            ).toLowerCase().trim();

        return (
            status === 'aktif' ||
            status === 'active' ||
            status === 'published' ||
            status === 'publish' ||
            status === 'terbit' ||
            status === 'dipublikasikan'
        );

    }).length;
}


/* =====================================================
   AGENDA MENDATANG
   ===================================================== */

function countUpcomingAgenda(data) {

    if (!Array.isArray(data)) {
        return 0;
    }

    if (data.length === 0) {
        return 0;
    }


    const sample =
        data[0];


    /*
     * Cari kolom tanggal agenda.
     */

    const dateKey =
        findKey(
            sample,
            [
                'tanggal',
                'tanggal_agenda',
                'tanggal_mulai',
                'tgl',
                'date',
                'start_date',
                'event_date',
                'waktu'
            ]
        );


    /*
     * Jika tidak menemukan kolom tanggal,
     * tampilkan jumlah seluruh agenda.
     */

    if (!dateKey) {
        return data.length;
    }


    const today =
        new Date();

    today.setHours(
        0,
        0,
        0,
        0
    );


    return data.filter(item => {

        const rawDate =
            item[dateKey];

        if (!rawDate) {
            return false;
        }


        const date =
            new Date(rawDate);

        if (isNaN(date.getTime())) {
            return false;
        }


        date.setHours(
            0,
            0,
            0,
            0
        );


        return date >= today;

    }).length;
}


/* =====================================================
   BERITA TERBARU
   ===================================================== */

function renderLatestNews(data) {

    const container =
        document.getElementById(
            'latest-news-container'
        );

    if (!container) return;


    if (!data || data.length === 0) {

        container.innerHTML = `
            <div class="py-10 text-center">

                <div
                    class="w-12 h-12 mx-auto mb-3
                           rounded-full bg-slate-100
                           flex items-center justify-center">

                    <svg
                        class="w-6 h-6 text-slate-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1">
                        </path>

                    </svg>

                </div>

                <p class="text-sm text-slate-500">
                    Belum ada berita.
                </p>

            </div>
        `;

        return;
    }


    /*
     * Urutkan berdasarkan tanggal jika tersedia.
     */

    const sortedData =
        [...data].sort(
            (a, b) => {

                const dateA =
                    getDateValue(a);

                const dateB =
                    getDateValue(b);

                return dateB - dateA;
            }
        );


    /*
     * Ambil maksimal 3 berita.
     */

    const latest =
        sortedData.slice(0, 3);


    container.innerHTML =
        latest.map(
            item => createNewsItem(item)
        ).join('');
}


/* =====================================================
   MEMBUAT ITEM BERITA
   ===================================================== */

function createNewsItem(item) {

    const title =
        getFirstValue(
            item,
            [
                'judul',
                'title',
                'nama',
                'judul_berita'
            ],
            'Berita Desa'
        );


    const image =
        getFirstValue(
            item,
            [
                'gambar',
                'image',
                'foto',
                'thumbnail',
                'image_url',
                'gambar_url',
                'foto_url'
            ],
            ''
        );


    const date =
        getFirstValue(
            item,
            [
                'tanggal',
                'tanggal_berita',
                'created_at',
                'date',
                'published_at'
            ],
            ''
        );


    const formattedDate =
        formatDate(date);


    const imageHTML =
        image
            ? `
                <img
                    src="${escapeHTML(image)}"
                    alt="${escapeHTML(title)}"
                    class="w-full h-full object-cover">
              `
            : `
                <div
                    class="w-full h-full
                           bg-green-50
                           text-primary
                           flex items-center
                           justify-center">

                    <svg
                        class="w-7 h-7"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1">
                        </path>

                    </svg>

                </div>
              `;


    return `
        <div
            class="flex gap-4
                   py-4
                   border-b border-slate-100
                   last:border-0">

            <div
                class="w-20 h-20
                       rounded-xl
                       overflow-hidden
                       bg-slate-100
                       shrink-0">

                ${imageHTML}

            </div>


            <div class="flex-1 min-w-0">

                <h3
                    class="font-semibold
                           text-slate-800
                           text-sm
                           line-clamp-2">

                    ${escapeHTML(title)}

                </h3>


                <p
                    class="text-xs
                           text-slate-400
                           mt-2">

                    ${formattedDate}

                </p>

            </div>

        </div>
    `;
}


/* =====================================================
   AKTIVITAS SISTEM
   ===================================================== */

function renderSystemActivity(
    berita,
    pengumuman,
    agenda,
    galeri
) {

    const container =
        document.getElementById(
            'activity-container'
        );

    if (!container) return;


    const activities = [];


    /*
     * Berita terbaru
     */

    if (berita.length > 0) {

        const latest =
            [...berita].sort(
                (a, b) =>
                    getDateValue(b) -
                    getDateValue(a)
            )[0];

        activities.push({
            icon: '📰',
            title: 'Berita terbaru ditambahkan',
            description:
                getFirstValue(
                    latest,
                    [
                        'judul',
                        'title',
                        'judul_berita'
                    ],
                    'Berita Desa'
                ),
            date:
                getDateValue(latest)
        });
    }


    /*
     * Pengumuman
     */

    if (pengumuman.length > 0) {

        const latest =
            [...pengumuman].sort(
                (a, b) =>
                    getDateValue(b) -
                    getDateValue(a)
            )[0];

        activities.push({
            icon: '📢',
            title: 'Pengumuman tersedia',
            description:
                getFirstValue(
                    latest,
                    [
                        'judul',
                        'title',
                        'judul_pengumuman'
                    ],
                    'Pengumuman Desa'
                ),
            date:
                getDateValue(latest)
        });
    }


    /*
     * Agenda
     */

    if (agenda.length > 0) {

        const latest =
            [...agenda].sort(
                (a, b) =>
                    getDateValue(b) -
                    getDateValue(a)
            )[0];

        activities.push({
            icon: '📅',
            title: 'Agenda desa tersedia',
            description:
                getFirstValue(
                    latest,
                    [
                        'judul',
                        'title',
                        'nama',
                        'nama_agenda'
                    ],
                    'Agenda Desa'
                ),
            date:
                getDateValue(latest)
        });
    }


    /*
     * Galeri
     */

    if (galeri.length > 0) {

        const latest =
            [...galeri].sort(
                (a, b) =>
                    getDateValue(b) -
                    getDateValue(a)
            )[0];

        activities.push({
            icon: '🖼️',
            title: 'Galeri diperbarui',
            description:
                getFirstValue(
                    latest,
                    [
                        'judul',
                        'title',
                        'nama',
                        'keterangan'
                    ],
                    'Dokumentasi kegiatan desa'
                ),
            date:
                getDateValue(latest)
        });
    }


    /*
     * Jika tidak ada aktivitas
     */

    if (activities.length === 0) {

        container.innerHTML = `
            <div
                class="text-center
                       py-8
                       text-sm
                       text-slate-400">

                Belum ada aktivitas sistem.

            </div>
        `;

        return;
    }


    /*
     * Urutkan aktivitas terbaru
     */

    activities.sort(
        (a, b) =>
            b.date - a.date
    );


    container.innerHTML =
        activities.slice(0, 5).map(
            activity => {

                return `
                    <div
                        class="relative
                               pl-7
                               pb-5
                               last:pb-0">

                        <div
                            class="absolute
                                   left-0
                                   top-0
                                   w-3
                                   h-3
                                   bg-primary
                                   rounded-full
                                   ring-4
                                   ring-white">
                        </div>


                        <p
                            class="text-sm
                                   font-semibold
                                   text-slate-700">

                            ${activity.icon}
                            ${escapeHTML(
                                activity.title
                            )}

                        </p>


                        <p
                            class="text-xs
                                   text-slate-500
                                   mt-1
                                   line-clamp-2">

                            ${escapeHTML(
                                activity.description
                            )}

                        </p>


                        <p
                            class="text-[11px]
                                   text-slate-400
                                   mt-1">

                            ${formatDateFromTimestamp(
                                activity.date
                            )}

                        </p>

                    </div>
                `;

            }
        ).join('');
}


/* =====================================================
   HELPER: CARI NAMA KOLOM
   ===================================================== */

function findKey(
    object,
    possibleKeys
) {

    if (!object) return null;


    const objectKeys =
        Object.keys(object);


    for (
        const key of possibleKeys
    ) {

        const found =
            objectKeys.find(
                objectKey =>
                    objectKey.toLowerCase() ===
                    key.toLowerCase()
            );

        if (found) {
            return found;
        }
    }


    return null;
}


/* =====================================================
   HELPER: AMBIL NILAI
   ===================================================== */

function getFirstValue(
    object,
    possibleKeys,
    fallback = ''
) {

    if (!object) {
        return fallback;
    }


    const key =
        findKey(
            object,
            possibleKeys
        );


    if (!key) {
        return fallback;
    }


    const value =
        object[key];


    if (
        value === null ||
        value === undefined ||
        value === ''
    ) {

        return fallback;
    }


    return String(value);
}


/* =====================================================
   HELPER: TANGGAL
   ===================================================== */

function getDateValue(item) {

    const rawDate =
        getFirstValue(
            item,
            [
                'tanggal',
                'tanggal_berita',
                'tanggal_pengumuman',
                'tanggal_agenda',
                'tanggal_mulai',
                'tgl',
                'date',
                'created_at',
                'updated_at',
                'published_at',
                'event_date',
                'start_date'
            ],
            ''
        );


    if (!rawDate) {
        return 0;
    }


    const timestamp =
        new Date(rawDate).getTime();


    if (isNaN(timestamp)) {
        return 0;
    }


    return timestamp;
}


/* =====================================================
   FORMAT TANGGAL
   ===================================================== */

function formatDate(date) {

    if (!date) {
        return 'Tanggal tidak tersedia';
    }


    const parsed =
        new Date(date);


    if (
        isNaN(
            parsed.getTime()
        )
    ) {

        return 'Tanggal tidak tersedia';
    }


    return parsed.toLocaleDateString(
        'id-ID',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }
    );
}


function formatDateFromTimestamp(
    timestamp
) {

    if (!timestamp) {
        return 'Tanggal tidak tersedia';
    }


    return new Date(
        timestamp
    ).toLocaleDateString(
        'id-ID',
        {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }
    );
}


/* =====================================================
   ESCAPE HTML
   ===================================================== */

function escapeHTML(value) {

    if (
        value === null ||
        value === undefined
    ) {

        return '';
    }


    return String(value)
        .replace(
            /&/g,
            '&amp;'
        )
        .replace(
            /</g,
            '&lt;'
        )
        .replace(
            />/g,
            '&gt;'
        )
        .replace(
            /"/g,
            '&quot;'
        )
        .replace(
            /'/g,
            '&#039;'
        );
}


/* =====================================================
   ERROR DASHBOARD
   ===================================================== */

function showDashboardError(
    message
) {

    console.error(
        message
    );

    const stats =
        [
            'stat-total-berita',
            'stat-pengumuman',
            'stat-agenda',
            'stat-galeri'
        ];


    stats.forEach(
        id => {

            const element =
                document.getElementById(id);

            if (element) {
                element.textContent = '-';
            }

        }
    );


    const news =
        document.getElementById(
            'latest-news-container'
        );

    if (news) {

        news.innerHTML = `
            <div
                class="p-6
                       text-center
                       text-sm
                       text-red-500">

                ${escapeHTML(message)}

            </div>
        `;
    }
}