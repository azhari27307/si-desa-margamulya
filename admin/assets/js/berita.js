/**
 * admin/assets/js/berita.js
 * Mengambil dan menampilkan data berita dari Supabase
 */

document.addEventListener('DOMContentLoaded', () => {
    loadBerita();
});
document.addEventListener('DOMContentLoaded', () => {
    loadBerita();

    const searchInput = document.getElementById('searchBerita');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const keyword = searchInput.value.toLowerCase().trim();
            loadBerita(keyword);
        });
    }
});

async function loadBerita(keyword = '')  {
    const tableBody = document.getElementById('beritaTableBody');

    if (!tableBody) return;

    // Tampilkan loading
    tableBody.innerHTML = `
        <tr>
            <td colspan="4" class="px-6 py-8 text-center text-slate-500">
                Memuat data berita...
            </td>
        </tr>
    `;

    try {
        let query = supabaseClient
        .from('berita')
        .select('*')
        .order('published_at', { ascending: false });

    if (keyword) {
        query = query.or(
            `title.ilike.%${keyword}%,category.ilike.%${keyword}%`
        );
    }

    const { data, error } = await query;

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" class="px-6 py-8 text-center text-slate-500">
                        Belum ada berita.
                    </td>
                </tr>
            `;
            return;
        }

        tableBody.innerHTML = data.map(berita => `
            <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">

                <td class="px-6 py-4">
                    <div class="font-medium text-slate-800">
                        ${escapeHTML(berita.title || '-')}
                    </div>
                </td>

                <td class="px-6 py-4">
                    <span class="inline-flex px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        ${escapeHTML(berita.category || '-')}
                    </span>
                </td>

                <td class="px-6 py-4 text-slate-500">
                    ${formatTanggal(berita.published_at)}
                </td>

                <td class="px-6 py-4 text-right">
                    <button
                        type="button"
                        class="text-blue-600 hover:text-blue-800 font-medium mr-3"
                        onclick="editBerita(${berita.id})">
                        Edit
                    </button>

                    <button
                        type="button"
                        class="text-red-600 hover:text-red-800 font-medium"
                        onclick="hapusBerita(${berita.id})">
                        Hapus
                    </button>
                </td>

            </tr>
        `).join('');

    } catch (error) {
        console.error('Gagal mengambil data berita:', error);

        tableBody.innerHTML = `
            <tr>
                <td colspan="4" class="px-6 py-8 text-center text-red-500">
                    Gagal memuat data berita.
                </td>
            </tr>
        `;
    }
}


/**
 * Format tanggal
 */
function formatTanggal(tanggal) {
    if (!tanggal) return '-';

    return new Date(tanggal).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });
}


/**
 * Mencegah HTML injection ketika menampilkan data
 */
function escapeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
/**
 * Menghapus berita
 */
async function hapusBerita(id) {
    const konfirmasi = confirm(
        'Apakah Anda yakin ingin menghapus berita ini?'
    );

    if (!konfirmasi) {
        return;
    }

    console.log('Mencoba menghapus berita dengan ID:', id);

    try {
        const { data, error } = await supabaseClient
            .from('berita')
            .delete()
            .eq('id', id)
            .select();

        console.log('Hasil delete:', data);
        console.log('Error delete:', error);

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            alert(
                'Data tidak terhapus. Kemungkinan ada masalah izin DELETE pada Supabase (RLS Policy).'
            );
            return;
        }

        alert('Berita berhasil dihapus.');

        await loadBerita();

    } catch (error) {
        console.error('Gagal menghapus berita:', error);

        alert('Gagal menghapus berita: ' + error.message);
    }
}
function editBerita(id) {
    console.log('Membuka edit berita dengan ID:', id);

    if (!id) {
        alert('ID berita tidak ditemukan.');
        return;
    }

    window.location.href = `edit-berita.html?id=${encodeURIComponent(id)}`;
}