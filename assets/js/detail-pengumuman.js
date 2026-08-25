/**
 * =========================================================
 * DETAIL PENGUMUMAN DESA - SI-DESA MARGAMULYA
 * PUBLIC
 * =========================================================
 */

document.addEventListener('DOMContentLoaded', function () {

    loadDetailPengumuman();
    setupShareButtons();

});


/**
 * =========================================================
 * AMBIL ID DARI URL
 * =========================================================
 */

function getPengumumanId() {

    const params = new URLSearchParams(
        window.location.search
    );

    return params.get('id');

}


/**
 * =========================================================
 * LOAD DETAIL PENGUMUMAN
 * =========================================================
 */

async function loadDetailPengumuman() {

    const id = getPengumumanId();

    console.log('ID Pengumuman:', id);


    if (!id) {

        showDetailError(
            'ID pengumuman tidak ditemukan.'
        );

        return;

    }


    try {

        console.log(
            'Memuat detail pengumuman dari Supabase...'
        );


        const {
            data,
            error
        } = await supabaseClient
            .from('pengumuman')
            .select('*')
            .eq('id', id)
            .eq('status', 'published')
            .single();


        if (error) {
            throw error;
        }


        if (!data) {

            showDetailError(
                'Pengumuman tidak ditemukan.'
            );

            return;

        }


        console.log(
            'DETAIL PENGUMUMAN:',
            data
        );


        renderDetailPengumuman(data);


        loadPengumumanTerkait(data);


    } catch (error) {

        console.error(
            'Gagal memuat detail pengumuman:',
            error
        );


        showDetailError(
            'Gagal memuat pengumuman. Silakan coba lagi.'
        );

    }

}


/**
 * =========================================================
 * RENDER DETAIL
 * =========================================================
 */

function renderDetailPengumuman(data) {

    /**
     * -----------------------------------------------------
     * TITLE
     * -----------------------------------------------------
     */

    const title =
        data.title ||
        'Tanpa Judul';


    const titleElement =
        document.getElementById(
            'detailTitle'
        );


    if (titleElement) {

        titleElement.textContent =
            title;

    }


    /**
     * -----------------------------------------------------
     * TITLE BROWSER
     * -----------------------------------------------------
     */

    document.title =
        `${title} - SI-DESA MARGAMULYA`;


    /**
     * -----------------------------------------------------
     * CATEGORY
     * -----------------------------------------------------
     */

    const category =
        data.category ||
        'Pengumuman';


    const categoryElement =
        document.getElementById(
            'detailCategory'
        );


    if (categoryElement) {

        categoryElement.textContent =
            category;

    }


    /**
     * -----------------------------------------------------
     * IMPORTANT BADGE
     * -----------------------------------------------------
     */

    const importantBadge =
        document.getElementById(
            'detailImportant'
        );


    if (importantBadge) {

        if (data.is_important === true) {

            importantBadge.classList.remove(
                'hidden'
            );

        } else {

            importantBadge.classList.add(
                'hidden'
            );

        }

    }


    /**
     * -----------------------------------------------------
     * DATE
     * -----------------------------------------------------
     */

    const date =
        data.published_at ||
        data.created_at;


    const dateElement =
        document.getElementById(
            'detailDate'
        );


    if (dateElement) {

        dateElement.textContent =
            formatTanggal(date);

    }


    /**
     * -----------------------------------------------------
     * TIME
     * -----------------------------------------------------
     */

    const timeElement =
        document.getElementById(
            'detailTime'
        );


    if (timeElement) {

        const waktu =
            data.event_time ||
            data.time ||
            data.waktu ||
            '';


        if (waktu) {

            timeElement.textContent =
                waktu;

            timeElement.parentElement
                .classList.remove('hidden');

        } else {

            timeElement.parentElement
                .classList.add('hidden');

        }

    }


    /**
     * -----------------------------------------------------
     * AUTHOR
     * -----------------------------------------------------
     */

    const authorElement =
        document.getElementById(
            'detailAuthor'
        );


    if (authorElement) {

        authorElement.textContent =
            data.author ||
            data.penulis ||
            'Pemdes';

    }


    /**
     * -----------------------------------------------------
     * EXCERPT
     * -----------------------------------------------------
     */

    const excerptElement =
        document.getElementById(
            'detailExcerpt'
        );


    if (excerptElement) {

        if (
            data.excerpt &&
            data.excerpt.trim() !== ''
        ) {

            excerptElement.textContent =
                data.excerpt;

        } else {

            excerptElement.parentElement
                .classList.add('hidden');

        }

    }


    /**
     * -----------------------------------------------------
     * CONTENT
     * -----------------------------------------------------
     */

    const contentElement =
        document.getElementById(
            'detailContent'
        );


    if (contentElement) {

        const content =
            data.content ||
            data.isi ||
            data.body ||
            '';


        if (content) {

            /**
             * Jika content dari database
             * sudah berupa HTML.
             */
            contentElement.innerHTML =
                content;

        } else {

            contentElement.innerHTML = `
                <p class="text-slate-500">
                    Isi pengumuman belum tersedia.
                </p>
            `;

        }

    }


    /**
     * -----------------------------------------------------
     * EVENT DATE
     * -----------------------------------------------------
     */

    const eventDateElement =
        document.getElementById(
            'eventDate'
        );


    const eventDate =
        data.event_date ||
        data.tanggal_kegiatan ||
        data.tanggal;


    if (
        eventDateElement &&
        eventDate
    ) {

        eventDateElement.textContent =
            formatTanggalLengkap(
                eventDate
            );

    }


    /**
     * -----------------------------------------------------
     * EVENT TIME
     * -----------------------------------------------------
     */

    const eventTimeElement =
        document.getElementById(
            'eventTime'
        );


    const eventTime =
        data.event_time ||
        data.waktu_kegiatan ||
        data.waktu;


    if (
        eventTimeElement &&
        eventTime
    ) {

        eventTimeElement.textContent =
            eventTime;

    }


    /**
     * -----------------------------------------------------
     * EVENT LOCATION
     * -----------------------------------------------------
     */

    const eventLocationElement =
        document.getElementById(
            'eventLocation'
        );


    const eventLocation =
        data.event_location ||
        data.lokasi_terdampak ||
        data.lokasi;


    if (
        eventLocationElement &&
        eventLocation
    ) {

        eventLocationElement.textContent =
            eventLocation;

    }


    /**
     * -----------------------------------------------------
     * SIGNATURE DATE
     * -----------------------------------------------------
     */

    const signatureDateElement =
        document.getElementById(
            'signatureDate'
        );


    if (signatureDateElement) {

        signatureDateElement.textContent =
            `Margamulya, ${formatTanggalLengkap(date)}`;

    }


    /**
     * -----------------------------------------------------
     * SIGNATURE POSITION
     * -----------------------------------------------------
     */

    const signaturePositionElement =
        document.getElementById(
            'signaturePosition'
        );


    if (signaturePositionElement) {

        signaturePositionElement.textContent =
            data.author_position ||
            data.jabatan ||
            'Kepala Desa Margamulya';

    }


    /**
     * -----------------------------------------------------
     * SIGNATURE NAME
     * -----------------------------------------------------
     */

    const signatureNameElement =
        document.getElementById(
            'signatureName'
        );


    if (signatureNameElement) {

        signatureNameElement.textContent =
            data.author_name ||
            data.nama_penulis ||
            'Iwan Setiawan.S.Ip';

    }


    /**
     * -----------------------------------------------------
     * COLOR ACCENT
     * -----------------------------------------------------
     */

    updateDetailTheme(
        data.is_important === true
    );

}


/**
 * =========================================================
 * UPDATE WARNA DETAIL
 * =========================================================
 */

function updateDetailTheme(isImportant) {

    const topAccent =
        document.getElementById(
            'detailTopAccent'
        );


    const highlight =
        document.getElementById(
            'detailHighlight'
        );


    if (!isImportant) {

        if (topAccent) {

            topAccent.className =
                'h-3 w-full bg-primary';

        }


        if (highlight) {

            highlight.classList.remove(
                'bg-rose-50',
                'border-rose-200'
            );

            highlight.classList.add(
                'bg-green-50',
                'border-green-200'
            );

        }

    }

}


/**
 * =========================================================
 * PENGUMUMAN TERKAIT
 * =========================================================
 */

async function loadPengumumanTerkait(
    currentData
) {

    const relatedContainer =
        document.getElementById(
            'relatedAnnouncements'
        );


    if (!relatedContainer) {
        return;
    }


    try {

        const {
            data,
            error
        } = await supabaseClient
            .from('pengumuman')
            .select('*')
            .eq('status', 'published')
            .neq('id', currentData.id)
            .order('published_at', {
                ascending: false
            })
            .limit(2);


        if (error) {
            throw error;
        }


        if (!data || data.length === 0) {

            relatedContainer.innerHTML = '';

            return;

        }


        relatedContainer.innerHTML =
            data.map(
                function (item) {

                    return createRelatedAnnouncement(
                        item
                    );

                }
            ).join('');


    } catch (error) {

        console.error(
            'Gagal memuat pengumuman terkait:',
            error
        );

    }

}


/**
 * =========================================================
 * CREATE RELATED ITEM
 * =========================================================
 */

function createRelatedAnnouncement(
    data
) {

    const category =
        String(
            data.category || ''
        ).trim();


    let iconBackground =
        'bg-green-50';

    let iconColor =
        'text-primary';


    if (
        category.toLowerCase() ===
        'kegiatan'
    ) {

        iconBackground =
            'bg-blue-50';

        iconColor =
            'text-blue-600';

    }

    else if (
        category.toLowerCase() ===
        'masyarakat'
    ) {

        iconBackground =
            'bg-amber-50';

        iconColor =
            'text-amber-600';

    }


    return `
        <a
            href="detail-pengumuman.html?id=${encodeURIComponent(data.id)}"
            class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-300 flex items-center gap-4 group">

            <div
                class="w-12 h-12 shrink-0 rounded-xl ${iconBackground} ${iconColor} flex items-center justify-center">

                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">

                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7H5v12a2 2 0 002 2h14" />

                </svg>

            </div>

            <div>

                <span
                    class="text-xs text-slate-400 font-medium mb-1 block">

                    ${escapeHTML(
                        formatTanggal(
                            data.published_at ||
                            data.created_at
                        )
                    )}

                </span>

                <h4
                    class="font-bold text-sm text-slate-800 line-clamp-2 leading-snug group-hover:text-primary transition-colors">

                    ${escapeHTML(
                        data.title ||
                        'Tanpa Judul'
                    )}

                </h4>

            </div>

        </a>
    `;

}


/**
 * =========================================================
 * SHARE BUTTON
 * =========================================================
 */

function setupShareButtons() {

    const shareWA =
        document.querySelector(
            '.share-wa'
        );


    const shareLink =
        document.querySelector(
            '.share-link'
        );


    if (shareWA) {

        shareWA.addEventListener(
            'click',
            function () {

                const url =
                    window.location.href;

                const title =
                    document.title;


                const whatsappURL =
                    `https://wa.me/?text=${encodeURIComponent(
                        title + '\n' + url
                    )}`;


                window.open(
                    whatsappURL,
                    '_blank'
                );

            }
        );

    }


    if (shareLink) {

        shareLink.addEventListener(
            'click',
            async function () {

                try {

                    await navigator.clipboard.writeText(
                        window.location.href
                    );


                    alert(
                        'Tautan pengumuman berhasil disalin.'
                    );


                } catch (error) {

                    console.error(
                        'Gagal menyalin tautan:',
                        error
                    );

                    alert(
                        'Gagal menyalin tautan.'
                    );

                }

            }
        );

    }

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


    if (
        isNaN(
            date.getTime()
        )
    ) {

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
 * FORMAT TANGGAL LENGKAP
 * =========================================================
 */

function formatTanggalLengkap(
    tanggal
) {

    if (!tanggal) {
        return '-';
    }


    const date =
        new Date(tanggal);


    if (
        isNaN(
            date.getTime()
        )
    ) {

        return '-';

    }


    return date.toLocaleDateString(
        'id-ID',
        {
            weekday: 'long',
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

function showDetailError(
    message
) {

    const main =
        document.querySelector(
            'main'
        );


    if (!main) {
        return;
    }


    main.innerHTML = `

        <div class="max-w-4xl mx-auto px-4 py-20">

            <div class="bg-white rounded-3xl shadow-lg border border-slate-100 p-10 text-center">

                <div class="w-16 h-16 mx-auto mb-6 rounded-full bg-red-50 text-red-500 flex items-center justify-center">

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        class="w-8 h-8"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M12 9v2m0 4h.01M10.29 3.86l-7.82 14a1 1 0 00.87 1.5h17.32a1 1 0 00.87-1.5l-7.82-14a1 1 0 00-1.74 0z" />

                    </svg>

                </div>

                <h2 class="text-2xl font-bold text-slate-800 mb-3">
                    Pengumuman Tidak Ditemukan
                </h2>

                <p class="text-slate-500 mb-8">
                    ${escapeHTML(message)}
                </p>

                <a
                    href="pengumuman.html"
                    class="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold">

                    Kembali ke Pengumuman

                </a>

            </div>

        </div>

    `;

}