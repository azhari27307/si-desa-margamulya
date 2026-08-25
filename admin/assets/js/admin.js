/**
 * admin/assets/js/admin.js
 * Core Javascript for SI-DESA Admin Dashboard
 */

document.addEventListener('DOMContentLoaded', async () => {
    createSidebar()
    // 1. Load semua partial
    await loadPartials();

    // 2. Buat tombol logout
    initLogoutButton();

    // 3. Initialize UI
    initSidebar();
    initDropdowns();
    setActiveMenu();
    updateBadgePengajuan();
    // Welcome toast
    if (
        window.location.pathname.includes('dashboard.html')
        && window.Toast
    ) {

        setTimeout(() => {

            Toast.show(
                'Selamat datang di Admin Dashboard!',
                'success'
            );

        }, 1000);

    }

});


/**
 * =====================================================
 * MEMBUAT SIDEBAR
 * =====================================================
 */

function createSidebar() {

    const container = document.getElementById('sidebar-container');

    if (!container) return;

    container.innerHTML = `
        <!-- Mobile Overlay -->
        <div
            id="mobile-overlay"
            class="hidden fixed inset-0 bg-black/40 z-40 lg:hidden">
        </div>

        <!-- Sidebar -->
        <aside
            id="admin-sidebar"
            class="fixed left-0 top-0 bottom-0 z-50
                   w-64 bg-white border-r border-slate-200
                   sidebar-transition
                   -translate-x-full lg:translate-x-0
                   flex flex-col">

            <!-- Logo -->
            <div class="h-20 px-5 border-b border-slate-100
                        flex items-center justify-between">

                <a
                    href="dashboard.html"
                    class="flex items-center gap-3">

                    <div class="w-12 h-12 flex items-center justify-center flex-shrink-0">

    <img
        src="/assets/images/logo-desa.png"
        alt="Logo Desa Margamulya"
        class="w-full h-full object-contain"
    >

</div>

                    <div class="sidebar-text">
                        <span
                            class="font-bold text-xl text-primary">
                            SI-DESA
                        </span>

                        <span
                            class="block text-[10px] text-slate-400
                                   uppercase tracking-wider">
                            Admin Margamulya
                        </span>
                    </div>

                </a>

                <!-- Desktop Collapse -->
                <button
                    id="sidebar-toggle-desktop"
                    class="hidden lg:flex w-8 h-8
                           items-center justify-center
                           rounded-lg text-slate-400
                           hover:bg-slate-100 hover:text-primary
                           transition-colors">

                    <svg
                        class="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M11 19l-7-7 7-7">
                        </path>

                    </svg>

                </button>

            </div>


            <!-- Menu -->
            <nav
                class="flex-1 overflow-y-auto px-3 py-5">

                <!-- UTAMA -->
                <p
                    class="sidebar-text px-3 mb-3
                           text-xs font-bold
                           text-slate-400 uppercase
                           tracking-wider">

                    Utama

                </p>


                <!-- Dashboard -->
                <a
                    href="dashboard.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Dashboard
                    </span>

                </a>


                <!-- KONTEN WEBSITE -->
                <p
                    class="sidebar-text px-3 mt-7 mb-3
                           text-xs font-bold
                           text-slate-400 uppercase
                           tracking-wider">

                    Konten Website

                </p>


                <!-- Berita -->
                <a
                    href="berita.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Berita
                    </span>

                </a>


                <!-- Pengumuman -->
                <a
                    href="pengumuman.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Pengumuman
                    </span>

                </a>


                <!-- Agenda -->
                <a
                    href="agenda.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Agenda
                    </span>

                </a>


                <!-- Galeri -->
                <a
                    href="galeri.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-10h.01M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Galeri
                    </span>

                </a>


                <!-- UMKM -->
                <a
                    href="umkm.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z">
                        </path>

                    </svg>

                    <span class="menu-text">
                        UMKM
                    </span>

                </a>
                <!-- =====================================================
                    PENGAJUAN
                ====================================================== -->

                <a
                    href="pengajuan.html"
                    class="menu-item flex items-center justify-between
                        px-3 py-3 mb-1 rounded-xl
                        text-slate-500
                        hover:bg-slate-50
                        hover:text-slate-900
                        transition-colors"
                >

                    <!-- Nama Pengajuan -->

                    <span
                        class="flex items-center gap-3 min-w-0"
                    >

                        <svg
                            class="w-5 h-5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >

                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M8 10h8m-8 4h5m5-10H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2z"
                            >
                            </path>

                        </svg>


                        <span
                            class="menu-text"
                        >
                            Pengajuan
                        </span>

                    </span>


                    <!-- =================================================
                        BADGE JUMLAH PENGAJUAN BARU
                    ================================================== -->

                    <span
                        id="badgePengajuan"
                        class="hidden
                            w-6 h-6
                            min-w-6
                            flex-shrink-0
                            rounded-full
                            bg-red-500
                            text-white
                            text-xs
                            font-bold
                            leading-none
                            items-center
                            justify-center
                            text-center"
                    >
                        0
                    </span>

                </a>

                <!-- PEMERINTAHAN -->
                <p
                    class="sidebar-text px-3 mt-7 mb-3
                           text-xs font-bold
                           text-slate-400 uppercase
                           tracking-wider">

                    Pemerintahan

                </p>


                <!-- Profil Desa -->
                <a
                    href="../pages/profil.html"
                    class="menu-item flex items-center gap-3
                           px-3 py-3 mb-1 rounded-xl
                           text-slate-500
                           hover:bg-slate-50
                           hover:text-slate-900
                           transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M12 12a4 4 0 100-8 4 4 0 000 8zm6 8a6 6 0 00-12 0">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Profil Desa
                    </span>

                </a>
                <!-- Ganti Password -->
                <a
                    href="ubah-password.html"
                    class="menu-item flex items-center gap-3
                        px-3 py-3 mb-1 rounded-xl
                        text-slate-500
                        hover:bg-slate-50
                        hover:text-slate-900
                        transition-colors">

                    <svg
                        class="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24">

                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M15 7a2 2 0 012 2m4 0a6 6 0 01-11.9 1.2M9 17l-4 4m0 0l-4-4m4 4V10">
                        </path>

                    </svg>

                    <span class="menu-text">
                        Ganti Password
                    </span>

                </a>

            </nav>


            

        </aside>
    `;
}


/**
 * =====================================================
 * LOAD NAVBAR & FOOTER
 * =====================================================
 */

async function loadPartials() {

    const partials = [
        {
            id: 'navbar-container',
            url: 'partials/navbar.html'
        },
        {
            id: 'footer-container',
            url: 'partials/footer.html'
        }
    ];

    for (const partial of partials) {

        const container =
            document.getElementById(partial.id);

        if (!container) continue;

        try {

            const response =
                await fetch(partial.url);

            if (response.ok) {

                const html =
                    await response.text();

                container.innerHTML = html;

            } else {

                console.error(
                    `Gagal memuat ${partial.url}: ${response.status}`
                );

            }

        } catch (error) {

            console.error(
                `Error memuat ${partial.url}:`,
                error
            );

        }
    }
}

/**
 * Membuat tombol logout secara otomatis di sidebar
 */
function initLogoutButton() {

    const sidebar = document.getElementById('admin-sidebar');

    if (!sidebar) {
        console.error('Sidebar tidak ditemukan!');
        return;
    }

    // Cek apakah tombol logout sudah ada
    if (document.getElementById('admin-logout-button')) {
        return;
    }

    // Buat container
    const logoutContainer = document.createElement('div');

    logoutContainer.className =
        'p-3 border-t border-slate-100 flex-shrink-0';

    // Buat tombol
    logoutContainer.innerHTML = `
        <button
            id="admin-logout-button"
            type="button"
            class="w-full flex items-center gap-3 px-3 py-3 rounded-xl
                   text-red-500 hover:bg-red-50
                   transition-colors group
                   justify-center lg:justify-start"
        >

            <svg
                class="w-5 h-5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 16l4-4m0 0l-4-4m4 4H7
                       m6 4v1a3 3 0 01-3 3H6
                       a3 3 0 01-3-3V7
                       a3 3 0 013-3h4
                       a3 3 0 013 3v1"
                ></path>
            </svg>

            <span class="menu-text text-sm font-medium whitespace-nowrap">
                Logout
            </span>

        </button>
    `;

    // Masukkan ke bagian paling bawah sidebar
    sidebar.appendChild(logoutContainer);

    // Event tombol logout
    const logoutButton =
        document.getElementById('admin-logout-button');

    logoutButton.addEventListener('click', logoutAdmin);
}


/**
 * Logout Admin
 */
async function logoutAdmin() {

    console.log('Proses logout dimulai...');

    try {

        const { error } =
            await supabaseClient.auth.signOut();

        if (error) {

            console.error('Logout gagal:', error);

            if (window.Toast) {
                Toast.show(
                    'Logout gagal. Silakan coba lagi.',
                    'error'
                );
            }

            return;
        }

        console.log('Logout berhasil');

        // Bersihkan data lokal
        localStorage.removeItem('admin_logged_in');

        // Kembali ke login
        window.location.href = 'login.html';

    } catch (error) {

        console.error(
            'Terjadi kesalahan saat logout:',
            error
        );

    }
}
/**
 * =====================================================
 * SIDEBAR
 * =====================================================
 */

function initSidebar() {

    const sidebar =
        document.getElementById('admin-sidebar');

    const mobileOverlay =
        document.getElementById('mobile-overlay');

    const toggleDesktop =
        document.getElementById(
            'sidebar-toggle-desktop'
        );

    const toggleMobile =
        document.getElementById(
            'sidebar-toggle-mobile'
        );

    const mainContent =
        document.getElementById('main-content');

    if (!sidebar) return;


    let isCollapsed =
        localStorage.getItem(
            'sidebar_collapsed'
        ) === 'true';


    /*
     * Kondisi awal desktop
     */

    if (
        isCollapsed &&
        window.innerWidth >= 1024
    ) {

        sidebar.classList.add(
            'sidebar-collapsed'
        );

        if (mainContent) {

            mainContent.classList.remove(
                'lg:ml-64'
            );

            mainContent.classList.add(
                'lg:ml-20'
            );

        }

    }


    /*
     * Tombol collapse desktop
     */

    if (toggleDesktop) {

        toggleDesktop.addEventListener(
            'click',
            () => {

                isCollapsed =
                    !isCollapsed;

                localStorage.setItem(
                    'sidebar_collapsed',
                    isCollapsed
                );


                if (isCollapsed) {

                    sidebar.classList.add(
                        'sidebar-collapsed'
                    );

                    if (mainContent) {

                        mainContent.classList.remove(
                            'lg:ml-64'
                        );

                        mainContent.classList.add(
                            'lg:ml-20'
                        );

                    }

                } else {

                    sidebar.classList.remove(
                        'sidebar-collapsed'
                    );

                    if (mainContent) {

                        mainContent.classList.remove(
                            'lg:ml-20'
                        );

                        mainContent.classList.add(
                            'lg:ml-64'
                        );

                    }

                }

            }
        );

    }


    /*
     * Tombol mobile
     */

    if (toggleMobile) {

        toggleMobile.addEventListener(
            'click',
            () => {

                sidebar.classList.toggle(
                    '-translate-x-full'
                );

                if (mobileOverlay) {

                    mobileOverlay.classList.toggle(
                        'hidden'
                    );

                }

            }
        );

    }


    /*
     * Klik overlay mobile
     */

    if (mobileOverlay) {

        mobileOverlay.addEventListener(
            'click',
            () => {

                sidebar.classList.add(
                    '-translate-x-full'
                );

                mobileOverlay.classList.add(
                    'hidden'
                );

            }
        );

    }


    /*
     * Resize
     */

    window.addEventListener(
        'resize',
        () => {

            if (window.innerWidth >= 1024) {

                sidebar.classList.remove(
                    '-translate-x-full'
                );

                if (mobileOverlay) {

                    mobileOverlay.classList.add(
                        'hidden'
                    );

                }


                if (isCollapsed) {

                    sidebar.classList.add(
                        'sidebar-collapsed'
                    );

                    if (mainContent) {

                        mainContent.classList.remove(
                            'lg:ml-64'
                        );

                        mainContent.classList.add(
                            'lg:ml-20'
                        );

                    }

                } else {

                    sidebar.classList.remove(
                        'sidebar-collapsed'
                    );

                    if (mainContent) {

                        mainContent.classList.remove(
                            'lg:ml-20'
                        );

                        mainContent.classList.add(
                            'lg:ml-64'
                        );

                    }

                }

            } else {

                sidebar.classList.remove(
                    'sidebar-collapsed'
                );

                sidebar.classList.add(
                    '-translate-x-full'
                );

                if (mainContent) {

                    mainContent.classList.remove(
                        'lg:ml-64',
                        'lg:ml-20'
                    );

                }

            }

        }
    );

}


/**
 * =====================================================
 * DROPDOWN
 * =====================================================
 */

function initDropdowns() {

    const profileBtn =
        document.getElementById(
            'profile-menu-btn'
        );

    const profileDropdown =
        document.getElementById(
            'profile-dropdown'
        );


    if (
        profileBtn &&
        profileDropdown
    ) {

        profileBtn.addEventListener(
            'click',
            (e) => {

                e.stopPropagation();

                profileDropdown.classList.toggle(
                    'hidden'
                );

            }
        );


        document.addEventListener(
            'click',
            (e) => {

                if (
                    !profileBtn.contains(
                        e.target
                    ) &&
                    !profileDropdown.contains(
                        e.target
                    )
                ) {

                    profileDropdown.classList.add(
                        'hidden'
                    );

                }

            }
        );

    }

}


/**
 * =====================================================
 * ACTIVE MENU
 * =====================================================
 */


function setActiveMenu() {

    const menuItems = document.querySelectorAll(
        '#admin-sidebar .menu-item'
    );

    const currentFile =
        window.location.pathname
            .split('/')
            .pop()
            .toLowerCase();

    console.log('Halaman aktif:', currentFile);

    menuItems.forEach(item => {

        const href = item.getAttribute('href');

        if (!href || href === '#') {
            return;
        }

        const fileName =
            href.split('/').pop().toLowerCase();

        console.log(
            'Menu:',
            fileName,
            '| Halaman:',
            currentFile
        );

        if (fileName === currentFile) {

            // Tandai menu sebagai aktif
            item.classList.add('active');
        
            // Hapus style menu biasa
            item.classList.remove(
                'text-slate-500',
                'hover:bg-slate-50',
                'hover:text-slate-900'
            );
        
            // Paksa style aktif
            item.classList.add(
                'bg-primary/10',
                'text-primary',
                'border-r-4',
                'border-primary'
            );
        
        } else {
        
            // Hapus semua style aktif
            item.classList.remove(
                'active',
                'bg-primary/10',
                'text-primary',
                'border-r-4',
                'border-primary'
            );
        
        }

    });

}
/**
 * Logout Admin
 */
async function logoutAdmin() {

    try {

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            console.error('Logout gagal:', error);

            if (window.Toast) {
                Toast.show('Logout gagal. Silakan coba lagi.', 'error');
            }

            return;
        }

        // Hapus data login lokal jika ada
        localStorage.removeItem('admin_logged_in');

        // Kembali ke halaman login
        window.location.href = 'login.html';

    } catch (error) {

        console.error('Terjadi kesalahan saat logout:', error);

    }
}
/**
 * =====================================================
 * BADGE PENGAJUAN
 * =====================================================
 *
 * Menampilkan jumlah pengajuan dengan status "baru"
 * pada seluruh halaman admin.
 *
 * Fungsi ini sengaja berada di admin.js karena
 * admin.js digunakan oleh seluruh halaman admin.
 * =====================================================
 */

async function updateBadgePengajuan() {

    const badge =
        document.getElementById(
            'badgePengajuan'
        );


    // Jika sidebar belum memiliki badge,
    // hentikan fungsi.

    if (!badge) {

        return;

    }


    // Pastikan Supabase tersedia.

    if (
        !window.supabaseClient
    ) {

        console.warn(
            'Supabase Client belum tersedia untuk badge pengajuan.'
        );

        return;

    }


    try {

        console.log(
            'Mengambil jumlah pengajuan baru...'
        );


        const {
            count,
            error
        } =
            await window.supabaseClient
                .from('pengajuan')
                .select(
                    'id',
                    {
                        count: 'exact',
                        head: true
                    }
                )
                .eq(
                    'status',
                    'baru'
                );


        if (error) {

            console.error(
                'Gagal mengambil jumlah pengajuan baru:',
                error
            );

            return;

        }


        const jumlahBaru =
            Number(
                count || 0
            );


        console.log(
            'JUMLAH PENGAJUAN BARU:',
            jumlahBaru
        );


        // =================================================
        // ADA PENGAJUAN BARU
        // =================================================

        if (
            jumlahBaru > 0
        ) {

            badge.textContent =
                jumlahBaru > 99
                    ? '99+'
                    : jumlahBaru;


            badge.classList.remove(
                'hidden'
            );


            badge.classList.add(
                'flex'
            );

        }


        // =================================================
        // TIDAK ADA PENGAJUAN BARU
        // =================================================

        else {

            badge.textContent =
                '0';


            badge.classList.add(
                'hidden'
            );


            badge.classList.remove(
                'flex'
            );

        }


    } catch (error) {

        console.error(
            'Error badge pengajuan:',
            error
        );

    }

}
