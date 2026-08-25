/**
 * =========================================================
 * ADMIN PENGAJUAN
 * SI-DESA MARGAMULYA
 * =========================================================
 */

console.log('ADMIN-PENGAJUAN.JS BERHASIL DIMUAT');


document.addEventListener(
    'DOMContentLoaded',
    async () => {

        console.log('DOM ADMIN PENGAJUAN SIAP');


        // =================================================
        // ELEMENT
        // =================================================

        const table =
            document.getElementById('pengajuanTable');

        const loading =
            document.getElementById('loadingPengajuan');

        const tableWrapper =
            document.getElementById('tableWrapper');

        const empty =
            document.getElementById('emptyPengajuan');

        const total =
            document.getElementById('totalPengajuan');

        const totalBaru =
            document.getElementById('totalBaru');

        const totalSelesai =
            document.getElementById('totalSelesai');

        const badge =
            document.getElementById('badgePengajuan');

        const search =
            document.getElementById('searchPengajuan');

        const filter =
            document.getElementById('filterStatus');

        const sessionAdmin =
            document.getElementById('sessionAdmin');


        // =================================================
        // MODAL DETAIL
        // =================================================

        const modalDetail =
            document.getElementById(
                'modalDetailPengajuan'
            );

        const btnTutupDetail =
            document.getElementById(
                'btnTutupDetail'
            );

        const btnTutupDetailBawah =
            document.getElementById(
                'btnTutupDetailBawah'
            );


        // =================================================
        // DATA
        // =================================================

        let semuaPengajuan = [];


        // =================================================
        // CEK SUPABASE
        // =================================================

        if (!window.supabaseClient) {

            console.error(
                'SUPABASE CLIENT TIDAK TERSEDIA'
            );

            loading.innerText =
                'Supabase Client tidak tersedia.';

            return;

        }


        console.log(
            'SUPABASE CLIENT TERSEDIA'
        );


        // =================================================
        // CEK SESSION ADMIN
        // =================================================

        const {
            data: sessionData,
            error: sessionError

        } =
            await window.supabaseClient
                .auth
                .getSession();


        if (sessionError) {

            console.error(
                'SESSION ERROR:',
                sessionError
            );

        }


        const session =
            sessionData?.session;


        if (!session) {

            console.warn(
                'ADMIN BELUM LOGIN'
            );

            if (sessionAdmin) {

                sessionAdmin.innerText =
                    'Belum login';

            }

            alert(
                'Sesi admin tidak ditemukan. Silakan login terlebih dahulu.'
            );

            return;

        }


        console.log(
            'ADMIN LOGIN:',
            session.user.email
        );


        if (sessionAdmin) {

            sessionAdmin.innerText =
                'Admin Desa Margamulya';
        
        }


        // =================================================
        // LOAD DATA
        // =================================================

        await loadPengajuan();


        // =================================================
        // FUNGSI LOAD
        // =================================================

        async function loadPengajuan() {

            console.log(
                'MENGAMBIL DATA PENGAJUAN...'
            );


            loading.classList.remove(
                'hidden'
            );

            tableWrapper.classList.add(
                'hidden'
            );

            empty.classList.add(
                'hidden'
            );


            const {
                data,
                error

            } =
                await window.supabaseClient
                    .from('pengajuan')
                    .select('*')
                    .order(
                        'created_at',
                        {
                            ascending: false
                        }
                    );


            if (error) {

                console.error(
                    'GAGAL MENGAMBIL PENGAJUAN:',
                    error
                );

                loading.innerText =
                    'Gagal mengambil data pengajuan: ' +
                    error.message;

                return;

            }


            console.log(
                'DATA PENGAJUAN:',
                data
            );


            semuaPengajuan =
                data || [];


            updateStatistik();

            renderTable();


            loading.classList.add(
                'hidden'
            );

        }


        // =================================================
        // STATISTIK
        // =================================================

        function updateStatistik() {

            const jumlah =
                semuaPengajuan.length;
        
            const baru =
                semuaPengajuan.filter(
                    item =>
                        item.status === 'baru'
                ).length;
        
            const selesai =
                semuaPengajuan.filter(
                    item =>
                        item.status === 'selesai'
                ).length;
        
        
            // ================================
            // UPDATE STATISTIK
            // ================================
        
            if (total) {
                total.innerText = jumlah;
            }
        
            if (totalBaru) {
                totalBaru.innerText = baru;
            }
        
            if (totalSelesai) {
                totalSelesai.innerText = selesai;
            }
        
        
            // ================================
            // BADGE PENGAJUAN
            // ================================
        
            if (badge) {
        
                if (baru > 0) {
        
                    badge.innerText = baru;
        
                    badge.classList.remove(
                        'hidden'
                    );
        
                } else {
        
                    badge.classList.add(
                        'hidden'
                    );
        
                }
        
            }
        
        }


        // =================================================
        // RENDER TABLE
        // =================================================

        function renderTable() {

            const keyword =
                search
                    ?.value
                    .toLowerCase()
                    .trim() || '';


            const statusFilter =
                filter?.value || 'semua';


            const filtered =
                semuaPengajuan.filter(
                    item => {

                        const cocokKeyword =

                            !keyword ||

                            (item.nama || '')
                                .toLowerCase()
                                .includes(keyword) ||

                            (item.kontak || '')
                                .toLowerCase()
                                .includes(keyword) ||

                            (item.pesan || '')
                                .toLowerCase()
                                .includes(keyword);


                        const cocokStatus =

                            statusFilter ===
                                'semua' ||

                            item.status ===
                                statusFilter;


                        return (
                            cocokKeyword &&
                            cocokStatus
                        );

                    }
                );


            table.innerHTML = '';


            if (
                filtered.length === 0
            ) {

                tableWrapper.classList.add(
                    'hidden'
                );

                empty.classList.remove(
                    'hidden'
                );

                return;

            }


            empty.classList.add(
                'hidden'
            );

            tableWrapper.classList.remove(
                'hidden'
            );


            filtered.forEach(
                item => {

                    const row =
                        document.createElement(
                            'tr'
                        );


                    row.className =
                        'hover:bg-slate-50 transition';


                    row.innerHTML = `

                        <!-- NAMA -->

                        <td class="px-6 py-5 align-top">

                            <div class="font-semibold text-slate-800">
                                ${escapeHTML(item.nama)}
                            </div>

                        </td>


                        <!-- KONTAK -->

                        <td class="px-6 py-5 align-top">

                            <div class="text-sm text-slate-600">
                                ${escapeHTML(item.kontak)}
                            </div>

                        </td>


                        <!-- KATEGORI -->

                        <td class="px-6 py-5 align-top">

                            <span
                                class="inline-block px-3 py-1
                                       rounded-full bg-green-50
                                       text-green-700 text-xs
                                       font-semibold">

                                ${escapeHTML(item.kategori)}

                            </span>

                        </td>


                        <!-- PESAN -->

                        <td class="px-6 py-5 align-top max-w-xs">

                            <div
                                class="text-sm text-slate-600
                                       line-clamp-3">

                                ${escapeHTML(item.pesan)}

                            </div>

                        </td>


                        <!-- STATUS -->

                        <td class="px-6 py-5 align-top">

                            <select
                                class="status-select
                                       text-xs font-semibold
                                       px-3 py-2 rounded-lg
                                       border border-slate-200
                                       outline-none"
                                data-id="${item.id}"
                                data-old-status="${escapeHTML(item.status)}">

                                <option
                                    value="baru"
                                    ${item.status === 'baru'
                                        ? 'selected'
                                        : ''}>

                                    Baru

                                </option>

                                <option
                                    value="diproses"
                                    ${item.status === 'diproses'
                                        ? 'selected'
                                        : ''}>

                                    Diproses

                                </option>

                                <option
                                    value="selesai"
                                    ${item.status === 'selesai'
                                        ? 'selected'
                                        : ''}>

                                    Selesai

                                </option>

                            </select>

                        </td>


                        <!-- TANGGAL -->

                        <td class="px-6 py-5 align-top">

                            <div class="text-xs text-slate-500">

                                ${formatTanggal(item.created_at)}

                            </div>

                        </td>


                        <!-- AKSI -->

                        <td class="px-6 py-5 align-top">

                            <div class="flex items-center gap-2">

                                <!-- DETAIL -->

                                <button
                                    type="button"
                                    class="btn-detail
                                           px-3 py-2
                                           rounded-lg
                                           bg-blue-50
                                           text-blue-600
                                           text-xs
                                           font-semibold
                                           hover:bg-blue-100"
                                    data-id="${item.id}">

                                    Detail

                                </button>


                                <!-- HAPUS -->

                                <button
                                    type="button"
                                    class="btn-hapus
                                           px-3 py-2
                                           rounded-lg
                                           bg-red-50
                                           text-red-600
                                           text-xs
                                           font-semibold
                                           hover:bg-red-100"
                                    data-id="${item.id}">

                                    Hapus

                                </button>

                            </div>

                        </td>

                    `;


                    table.appendChild(
                        row
                    );

                }
            );


            // =================================================
            // EVENT DETAIL
            // =================================================

            document
                .querySelectorAll(
                    '.btn-detail'
                )
                .forEach(
                    button => {

                        button.addEventListener(
                            'click',
                            () => {

                                const id =
                                    button.dataset.id;

                                bukaDetail(
                                    id
                                );

                            }
                        );

                    }
                );


            // =================================================
            // EVENT HAPUS
            // =================================================

            document
                .querySelectorAll(
                    '.btn-hapus'
                )
                .forEach(
                    button => {

                        button.addEventListener(
                            'click',
                            async () => {

                                const id =
                                    button.dataset.id;

                                await hapusPengajuan(
                                    id
                                );

                            }
                        );

                    }
                );


            // =================================================
            // EVENT STATUS
            // =================================================

            document
                .querySelectorAll(
                    '.status-select'
                )
                .forEach(
                    select => {

                        select.addEventListener(
                            'change',
                            async function () {

                                const id =
                                    this.dataset.id;

                                const statusBaru =
                                    this.value;

                                const statusLama =
                                    this.dataset.oldStatus;


                                // =====================================
                                // KONFIRMASI
                                // =====================================

                                const konfirmasi =
                                    confirm(
                                        'Apakah Anda yakin ingin mengubah status pengajuan ini dari "' +
                                        labelStatus(statusLama) +
                                        '" menjadi "' +
                                        labelStatus(statusBaru) +
                                        '"?'
                                    );


                                // Jika batal

                                if (!konfirmasi) {

                                    this.value =
                                        statusLama;

                                    return;

                                }


                                const berhasil =
                                    await updateStatus(
                                        id,
                                        statusBaru
                                    );


                                // Jika gagal

                                if (!berhasil) {

                                    this.value =
                                        statusLama;

                                    return;

                                }


                                // Simpan status baru

                                this.dataset.oldStatus =
                                    statusBaru;

                            }
                        );

                    }
                );

        }


        // =================================================
        // DETAIL PENGAJUAN
        // =================================================

        function bukaDetail(id) {

            const item =
                semuaPengajuan.find(
                    pengajuan =>
                        String(pengajuan.id) ===
                        String(id)
                );


            if (!item) {

                alert(
                    'Data pengajuan tidak ditemukan.'
                );

                return;

            }


            document.getElementById(
                'detailNama'
            ).innerText =
                item.nama || '-';


            document.getElementById(
                'detailKontak'
            ).innerText =
                item.kontak || '-';


            document.getElementById(
                'detailKategori'
            ).innerText =
                item.kategori || '-';


            document.getElementById(
                'detailStatus'
            ).innerText =
                labelStatus(
                    item.status
                );


            document.getElementById(
                'detailTanggal'
            ).innerText =
                formatTanggal(
                    item.created_at
                );


            document.getElementById(
                'detailPesan'
            ).innerText =
                item.pesan || '-';


            modalDetail.classList.remove(
                'hidden'
            );

        }


        // =================================================
        // TUTUP DETAIL
        // =================================================

        function tutupDetail() {

            modalDetail.classList.add(
                'hidden'
            );

        }


        if (btnTutupDetail) {

            btnTutupDetail.addEventListener(
                'click',
                tutupDetail
            );

        }


        if (btnTutupDetailBawah) {

            btnTutupDetailBawah.addEventListener(
                'click',
                tutupDetail
            );

        }


        // Klik area luar modal

        if (modalDetail) {

            modalDetail.addEventListener(
                'click',
                function (e) {

                    if (
                        e.target ===
                        modalDetail
                    ) {

                        tutupDetail();

                    }

                }
            );

        }


        // =================================================
        // HAPUS PENGAJUAN
        // =================================================

        async function hapusPengajuan(id) {

            const item =
                semuaPengajuan.find(
                    pengajuan =>
                        String(pengajuan.id) ===
                        String(id)
                );


            if (!item) {

                alert(
                    'Data pengajuan tidak ditemukan.'
                );

                return;

            }


            const konfirmasi =
                confirm(
                    'Apakah Anda yakin ingin menghapus pengajuan dari "' +
                    item.nama +
                    '"?\n\nData yang sudah dihapus tidak dapat dikembalikan.'
                );


            if (!konfirmasi) {

                return;

            }


            console.log(
                'MENGHAPUS PENGAJUAN:',
                id
            );


            const {
                error
            } =
                await window.supabaseClient
                    .from('pengajuan')
                    .delete()
                    .eq(
                        'id',
                        id
                    );


            if (error) {

                console.error(
                    'GAGAL MENGHAPUS:',
                    error
                );


                alert(
                    'Gagal menghapus pengajuan:\n' +
                    error.message
                );

                return;

            }


            console.log(
                'PENGAJUAN BERHASIL DIHAPUS'
            );


            // Hapus dari data lokal

            semuaPengajuan =
                semuaPengajuan.filter(
                    pengajuan =>
                        String(pengajuan.id) !==
                        String(id)
                );


            updateStatistik();

            renderTable();


            alert(
                'Pengajuan berhasil dihapus.'
            );

        }


        // =================================================
        // UPDATE STATUS
        // =================================================

        async function updateStatus(
            id,
            status
        ) {

            console.log(
                'UPDATE STATUS:',
                id,
                status
            );


            const {
                error
            } =
                await window.supabaseClient
                    .from('pengajuan')
                    .update({
                        status: status,
                        updated_at:
                            new Date()
                                .toISOString()
                    })
                    .eq(
                        'id',
                        id
                    );


            if (error) {

                console.error(
                    'GAGAL UPDATE STATUS:',
                    error
                );


                alert(
                    'Gagal mengubah status:\n' +
                    error.message
                );

                return false;

            }


            console.log(
                'STATUS BERHASIL DIUBAH'
            );


            // Update data lokal

            const index =
                semuaPengajuan.findIndex(
                    item =>
                        String(item.id) ===
                        String(id)
                );


            if (index !== -1) {

                semuaPengajuan[index].status =
                    status;

            }


            updateStatistik();


            return true;

        }


        // =================================================
        // SEARCH
        // =================================================

        if (search) {

            search.addEventListener(
                'input',
                renderTable
            );

        }


        // =================================================
        // FILTER
        // =================================================

        if (filter) {

            filter.addEventListener(
                'change',
                renderTable
            );

        }


        // =================================================
        // ESCAPE HTML
        // =================================================

        function escapeHTML(
            value
        ) {

            if (
                value === null ||
                value === undefined
            ) {

                return '-';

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


        // =================================================
        // LABEL STATUS
        // =================================================

        function labelStatus(
            status
        ) {

            if (
                status === 'baru'
            ) {

                return 'Baru';

            }


            if (
                status === 'diproses'
            ) {

                return 'Diproses';

            }


            if (
                status === 'selesai'
            ) {

                return 'Selesai';

            }


            return status || '-';

        }


        // =================================================
        // FORMAT TANGGAL
        // =================================================

        function formatTanggal(
            tanggal
        ) {

            if (!tanggal) {

                return '-';

            }


            const date =
                new Date(
                    tanggal
                );


            return date.toLocaleDateString(
                'id-ID',
                {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                }
            );

        }

    }
);