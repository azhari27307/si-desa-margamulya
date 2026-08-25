/**
 * admin/assets/js/pengumuman.js
 * Mengelola data pengumuman dari Supabase
 */

document.addEventListener('DOMContentLoaded', () => {

    loadPengumuman();

    const searchInput = document.getElementById('searchPengumuman');

    if (searchInput) {

        searchInput.addEventListener('input', () => {

            const keyword = searchInput.value
                .toLowerCase()
                .trim();

            loadPengumuman(keyword);

        });

    }

});


/**
 * Mengambil data pengumuman
 */
async function loadPengumuman(keyword = '') {

    const tableBody = document.getElementById('pengumumanTableBody');

    if (!tableBody) return;


    // Loading
    tableBody.innerHTML = `
        <tr>
            <td colspan="6" class="px-6 py-8 text-center text-slate-500">
                Memuat data pengumuman...
            </td>
        </tr>
    `;


    try {

        let query = supabaseClient
            .from('pengumuman')
            .select('*')
            .order('published_at', {
                ascending: false
            });


        // Pencarian
        if (keyword) {

            query = query.or(
                `title.ilike.%${keyword}%,category.ilike.%${keyword}%,excerpt.ilike.%${keyword}%`
            );

        }


        const { data, error } = await query;


        if (error) {
            throw error;
        }


        // Tidak ada data
        if (!data || data.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td
                        colspan="6"
                        class="px-6 py-8 text-center text-slate-500"
                    >
                        Belum ada pengumuman.
                    </td>
                </tr>
            `;

            return;
        }


        // Tampilkan data
        tableBody.innerHTML = data.map(pengumuman => {

            const status = pengumuman.status || 'draft';

            const statusClass =
                status === 'published'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-600';


            const priorityClass =
                pengumuman.is_important
                    ? 'bg-red-100 text-red-700'
                    : 'bg-slate-100 text-slate-500';


            return `

                <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">

                    <!-- Judul -->
                    <td class="px-6 py-4">

                        <div class="font-medium text-slate-800">
                            ${escapeHTML(pengumuman.title || '-')}
                        </div>

                        ${
                            pengumuman.is_important
                                ? `
                                    <div class="text-xs text-red-500 mt-1 font-medium">
                                        ● Pengumuman Penting
                                    </div>
                                `
                                : ''
                        }

                    </td>


                    <!-- Kategori -->
                    <td class="px-6 py-4">

                        <span class="inline-flex px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">

                            ${escapeHTML(
                                pengumuman.category || '-'
                            )}

                        </span>

                    </td>


                    <!-- Status -->
                    <td class="px-6 py-4">

                        <span class="inline-flex px-3 py-1 rounded-full ${statusClass} text-xs font-medium">

                            ${
                                status === 'published'
                                    ? 'Published'
                                    : 'Draft'
                            }

                        </span>

                    </td>


                    <!-- Prioritas -->
                    <td class="px-6 py-4">

                        <span class="inline-flex px-3 py-1 rounded-full ${priorityClass} text-xs font-medium">

                            ${
                                pengumuman.is_important
                                    ? 'Penting'
                                    : 'Normal'
                            }

                        </span>

                    </td>


                    <!-- Tanggal -->
                    <td class="px-6 py-4 text-slate-500">

                        ${formatTanggal(
                            pengumuman.published_at ||
                            pengumuman.created_at
                        )}

                    </td>


                    <!-- Aksi -->
                    <td class="px-6 py-4 text-right whitespace-nowrap">

                        <button
                            type="button"
                            class="text-blue-600 hover:text-blue-800 font-medium mr-3"
                            onclick="editPengumuman(${pengumuman.id})"
                        >
                            Edit
                        </button>


                        <button
                            type="button"
                            class="text-red-600 hover:text-red-800 font-medium"
                            onclick="hapusPengumuman(${pengumuman.id})"
                        >
                            Hapus
                        </button>

                    </td>

                </tr>

            `;

        }).join('');


    } catch (error) {

        console.error(
            'Gagal mengambil data pengumuman:',
            error
        );


        tableBody.innerHTML = `
            <tr>
                <td
                    colspan="6"
                    class="px-6 py-8 text-center text-red-500"
                >
                    Gagal memuat data pengumuman.
                </td>
            </tr>
        `;

    }

}


/**
 * Format tanggal Indonesia
 */
function formatTanggal(tanggal) {

    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleDateString(
        'id-ID',
        {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        }
    );

}


/**
 * Escape HTML
 */
function escapeHTML(text) {

    const div = document.createElement('div');

    div.textContent = text ?? '';

    return div.innerHTML;

}


/**
 * Edit pengumuman
 */
function editPengumuman(id) {

    console.log(
        'Membuka edit pengumuman dengan ID:',
        id
    );


    if (!id) {

        alert(
            'ID pengumuman tidak ditemukan.'
        );

        return;
    }


    window.location.href =
        `edit-pengumuman.html?id=${encodeURIComponent(id)}`;

}


/**
 * Hapus pengumuman
 */
async function hapusPengumuman(id) {

    const konfirmasi = confirm(
        'Apakah Anda yakin ingin menghapus pengumuman ini?'
    );


    if (!konfirmasi) {
        return;
    }


    try {

        const { data, error } = await supabaseClient
            .from('pengumuman')
            .delete()
            .eq('id', id)
            .select();


        if (error) {
            throw error;
        }


        if (!data || data.length === 0) {

            alert(
                'Data tidak terhapus. Kemungkinan ada masalah izin DELETE pada Supabase (RLS Policy).'
            );

            return;
        }


        alert(
            'Pengumuman berhasil dihapus.'
        );


        await loadPengumuman();


    } catch (error) {

        console.error(
            'Gagal menghapus pengumuman:',
            error
        );


        alert(
            'Gagal menghapus pengumuman: ' +
            error.message
        );

    }

}