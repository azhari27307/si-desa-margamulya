/**
 * assets/js/galeri-public.js
 * Menampilkan galeri Desa Margamulya dari Supabase
 */

console.log('GALERI PUBLIC JS BERHASIL DIMUAT');
let galeriRequestId = 0;
document.addEventListener('DOMContentLoaded', () => {

    console.log('DOM GALERI PUBLIC SIAP');

    loadGaleriPublic();

    // Filter kategori
    const filterButtons =
        document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {

        button.addEventListener('click', async () => {

            const kategori = button.dataset.filter;
        
            console.log('FILTER DIKLIK:', kategori);
        
            // Ubah tombol aktif
            filterButtons.forEach(btn => {
        
                btn.classList.remove(
                    'bg-primary',
                    'text-white',
                    'shadow-md'
                );
        
                btn.classList.add(
                    'bg-slate-50',
                    'text-slate-600'
                );
        
            });
        
            button.classList.remove(
                'bg-slate-50',
                'text-slate-600'
            );
        
            button.classList.add(
                'bg-primary',
                'text-white',
                'shadow-md'
            );
        
            // Load kategori yang dipilih
            await loadGaleriPublic(kategori);
        
        });

    });


    // Tombol reset
    const resetButton =
        document.getElementById('resetFilterBtn');

    if (resetButton) {

        resetButton.addEventListener('click', () => {

            loadGaleriPublic('Semua');

        });

    }

});


/**
 * ==========================================
 * LOAD GALERI DARI SUPABASE
 * ==========================================
 */

async function loadGaleriPublic(kategori = 'Semua') {

    // ==========================================
    // AMBIL ELEMENT HTML
    // ==========================================

    const gallery = document.getElementById('regularSection');
    const emptyState = document.getElementById('emptyState');

    if (!gallery) {
        console.error('Element #regularSection tidak ditemukan.');
        return;
    }

    console.log(
        'Mengambil data galeri dari Supabase...',
        kategori
    );


    // ==========================================
    // LOADING
    // ==========================================

    gallery.innerHTML = `
        <div class="col-span-full flex justify-center items-center py-20">
            <div class="text-center">

                <div class="w-10 h-10 border-4 border-green-200 border-t-primary rounded-full animate-spin mx-auto mb-4">
                </div>

                <p class="text-slate-500">
                    Memuat galeri...
                </p>

            </div>
        </div>
    `;

    if (emptyState) {
        emptyState.classList.add('hidden');
        emptyState.classList.remove('flex');
    }


    try {

        // ==========================================
        // QUERY SUPABASE
        // ==========================================

        let query = supabaseClient
            .from('galeri')
            .select('*')
            .order('created_at', {
                ascending: false
            });


        // ==========================================
        // FILTER KATEGORI
        // ==========================================

        if (kategori && kategori !== 'Semua') {

            query = query.eq(
                'category',
                kategori
            );

        }


        // ==========================================
        // EKSEKUSI QUERY
        // ==========================================

        const {
            data,
            error
        } = await query;


        console.log(
            'DATA GALERI PUBLIC:',
            data
        );

        console.log(
            'ERROR:',
            error
        );


        if (error) {
            throw error;
        }


        // ==========================================
        // DATA KOSONG
        // ==========================================

        if (!data || data.length === 0) {

            gallery.innerHTML = '';

            if (emptyState) {

                emptyState.classList.remove('hidden');
                emptyState.classList.add('flex');

            }

            return;
        }


        // ==========================================
        // TAMPILKAN FOTO
        // ==========================================

        gallery.innerHTML = data.map(galeri => {

            console.log(
                'JUDUL:',
                galeri.title,
                '| IMAGE URL:',
                galeri.image_url
            );


            return `
                <div
                    class="news-card group relative rounded-2xl overflow-hidden cursor-pointer bg-slate-200">

                    <div class="aspect-[4/3] relative">

                        <img
                            src="${escapeHTML(galeri.image_url)}"
                            alt="${escapeHTML(
                                galeri.title ||
                                'Foto Galeri Desa'
                            )}"
                            loading="lazy"
                            class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        >

                        <div
                            class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        </div>

                    </div>


                    <div
                        class="absolute bottom-0 left-0 right-0 p-6 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">

                        <span
                            class="news-category bg-primary text-white text-xs font-bold px-2 py-1 rounded mb-2 inline-block">

                            ${escapeHTML(
                                galeri.category || 'Kegiatan'
                            )}

                        </span>


                        <h3
                            class="news-title text-white font-bold text-lg">

                            ${escapeHTML(
                                galeri.title ||
                                'Dokumentasi Desa'
                            )}

                        </h3>

                    </div>

                </div>
            `;

        }).join('');


    } catch (error) {

        console.error(
            'Gagal mengambil galeri:',
            error
        );


        gallery.innerHTML = `
            <div class="col-span-full text-center py-20">

                <div
                    class="w-20 h-20 mx-auto bg-red-50 rounded-full flex items-center justify-center mb-5">

                    <span class="text-3xl">
                        ⚠️
                    </span>

                </div>

                <h3
                    class="text-xl font-bold text-slate-800 mb-2">

                    Gagal Memuat Galeri

                </h3>

                <p class="text-slate-500">

                    Silakan coba lagi beberapa saat kemudian.

                </p>

            </div>
        `;

    }

}


/**
 * ==========================================
 * ESCAPE HTML
 * ==========================================
 */

function escapeHTML(text) {

    const div =
        document.createElement('div');

    div.textContent =
        text ?? '';

    return div.innerHTML;

}