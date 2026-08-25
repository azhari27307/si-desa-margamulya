/**
 * admin/assets/js/agenda.js
 * Mengelola data agenda dari Supabase
 */

document.addEventListener('DOMContentLoaded', () => {

    loadAgenda();

    const searchInput =
        document.getElementById('searchAgenda');

    if (searchInput) {

        searchInput.addEventListener('input', () => {

            const keyword =
                searchInput.value
                    .toLowerCase()
                    .trim();

            loadAgenda(keyword);

        });

    }

});


/**
 * Mengambil data agenda
 */
async function loadAgenda(keyword = '') {

    const tableBody =
        document.getElementById('agendaTableBody');

    if (!tableBody) return;


    // Loading
    tableBody.innerHTML = `
        <tr>
            <td
                colspan="5"
                class="px-6 py-8 text-center text-slate-500"
            >
                Memuat data agenda...
            </td>
        </tr>
    `;


    try {

        let query = supabaseClient
            .from('agenda')
            .select('*')
            .order('date', {
                ascending: true
            });


        // Pencarian
        if (keyword) {

            query = query.or(
                `title.ilike.%${keyword}%,category.ilike.%${keyword}%,location.ilike.%${keyword}%,description.ilike.%${keyword}%`
            );

        }


        const {
            data,
            error
        } = await query;


        if (error) {
            throw error;
        }


        console.log(
            'DATA AGENDA:',
            data
        );


        // Tidak ada data
        if (!data || data.length === 0) {

            tableBody.innerHTML = `
                <tr>
                    <td
                        colspan="5"
                        class="px-6 py-8 text-center text-slate-500"
                    >
                        Belum ada agenda.
                    </td>
                </tr>
            `;

            return;
        }


        // Tampilkan data
        tableBody.innerHTML = data.map(agenda => {

            return `

                <tr
                    class="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                >

                    <!-- Judul -->
                    <td class="px-6 py-4">

                        <div
                            class="font-medium text-slate-800"
                        >
                            ${escapeHTML(
                                agenda.title || '-'
                            )}
                        </div>

                        ${
                            agenda.location
                                ? `
                                    <div class="text-xs text-slate-400 mt-1">
                                        📍 ${escapeHTML(
                                            agenda.location
                                        )}
                                    </div>
                                `
                                : ''
                        }

                    </td>


                    <!-- Kategori -->
                    <td class="px-6 py-4">

                        <span
                            class="inline-flex px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium"
                        >
                            ${escapeHTML(
                                agenda.category || '-'
                            )}
                        </span>

                    </td>


                    <!-- Tanggal -->
                    <td
                        class="px-6 py-4 text-slate-500 whitespace-nowrap"
                    >

                        ${formatTanggal(
                            agenda.date
                        )}

                    </td>


                    <!-- Waktu -->
                    <td
                        class="px-6 py-4 text-slate-500 whitespace-nowrap"
                    >

                        ${escapeHTML(
                            agenda.time || '-'
                        )}

                    </td>


                    <!-- Aksi -->
                    <td
                        class="px-6 py-4 text-right whitespace-nowrap"
                    >

                        <button
                            type="button"
                            class="text-blue-600 hover:text-blue-800 font-medium mr-3"
                            onclick="editAgenda(${agenda.id})"
                        >
                            Edit
                        </button>


                        <button
                            type="button"
                            class="text-red-600 hover:text-red-800 font-medium"
                            onclick="hapusAgenda(${agenda.id})"
                        >
                            Hapus
                        </button>

                    </td>

                </tr>

            `;

        }).join('');


    } catch (error) {

        console.error(
            'Gagal mengambil data agenda:',
            error
        );


        tableBody.innerHTML = `
            <tr>
                <td
                    colspan="5"
                    class="px-6 py-8 text-center text-red-500"
                >
                    Gagal memuat data agenda.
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


    return new Date(
        tanggal + 'T00:00:00'
    ).toLocaleDateString(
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

    const div =
        document.createElement('div');

    div.textContent =
        text ?? '';

    return div.innerHTML;

}


/**
 * Edit agenda
 */
function editAgenda(id) {

    console.log(
        'Membuka edit agenda dengan ID:',
        id
    );


    if (!id) {

        alert(
            'ID agenda tidak ditemukan.'
        );

        return;
    }


    window.location.href =
        `edit-agenda.html?id=${encodeURIComponent(id)}`;

}


/**
 * Hapus agenda
 */
async function hapusAgenda(id) {

    const konfirmasi =
        confirm(
            'Apakah Anda yakin ingin menghapus agenda ini?'
        );


    if (!konfirmasi) {
        return;
    }


    console.log(
        'Mencoba menghapus agenda dengan ID:',
        id
    );


    try {

        const {
            data,
            error
        } = await supabaseClient

            .from('agenda')

            .delete()

            .eq('id', id)

            .select();


        console.log(
            'HASIL DELETE:',
            data
        );


        console.log(
            'ERROR DELETE:',
            error
        );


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
            'Agenda berhasil dihapus.'
        );


        await loadAgenda();


    } catch (error) {

        console.error(
            'Gagal menghapus agenda:',
            error
        );


        alert(
            'Gagal menghapus agenda: ' +
            error.message
        );

    }

}