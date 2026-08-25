/**
 * =========================================================
 * UBAH PASSWORD ADMIN
 * SI-DESA MARGAMULYA
 * =========================================================
 */

console.log('UBAH-PASSWORD.JS BERHASIL DIMUAT');


document.addEventListener(
    'DOMContentLoaded',
    async () => {

        console.log('DOM UBAH PASSWORD SIAP');


        // =====================================================
        // ELEMENT
        // =====================================================

        const form =
            document.getElementById(
                'formUbahPassword'
            );

        const passwordLama =
            document.getElementById(
                'passwordLama'
            );

        const passwordBaru =
            document.getElementById(
                'passwordBaru'
            );

        const konfirmasiPassword =
            document.getElementById(
                'konfirmasiPassword'
            );

        const btnSimpan =
            document.getElementById(
                'btnSimpanPassword'
            );

        const pesan =
            document.getElementById(
                'pesanPassword'
            );


        // =====================================================
        // CEK ELEMENT
        // =====================================================

        if (!form) {

            console.error(
                'FORM UBAH PASSWORD TIDAK DITEMUKAN'
            );

            return;

        }


        if (!passwordLama) {

            console.error(
                'INPUT passwordLama TIDAK DITEMUKAN'
            );

            return;

        }


        if (!passwordBaru) {

            console.error(
                'INPUT passwordBaru TIDAK DITEMUKAN'
            );

            return;

        }


        if (!konfirmasiPassword) {

            console.error(
                'INPUT konfirmasiPassword TIDAK DITEMUKAN'
            );

            return;

        }


        if (!btnSimpan) {

            console.error(
                'BUTTON btnSimpanPassword TIDAK DITEMUKAN'
            );

            return;

        }


        console.log(
            'SEMUA ELEMENT UBAH PASSWORD DITEMUKAN'
        );


        // =====================================================
        // CEK SUPABASE
        // =====================================================

        if (!window.supabaseClient) {

            console.error(
                'SUPABASE CLIENT TIDAK TERSEDIA'
            );

            tampilkanPesan(
                'Supabase Client tidak tersedia.',
                'error'
            );

            return;

        }


        console.log(
            'SUPABASE CLIENT TERSEDIA'
        );


        // =====================================================
        // CEK SESSION ADMIN
        // =====================================================

        const {
            data: sessionData,
            error: sessionError

        } =
            await window.supabaseClient
                .auth
                .getSession();


        if (sessionError) {

            console.error(
                'GAGAL MENGAMBIL SESSION:',
                sessionError
            );

            tampilkanPesan(
                'Gagal memeriksa sesi admin.',
                'error'
            );

            return;

        }


        const session =
            sessionData?.session;


        if (!session) {

            console.warn(
                'ADMIN BELUM LOGIN'
            );

            tampilkanPesan(
                'Sesi admin tidak ditemukan. Silakan login kembali.',
                'error'
            );

            return;

        }


        const email =
            session.user.email;


        console.log(
            'ADMIN TERDETEKSI:',
            email
        );


        // =====================================================
        // SUBMIT FORM
        // =====================================================

        form.addEventListener(
            'submit',
            async function (event) {

                event.preventDefault();


                console.log(
                    'FORM UBAH PASSWORD DIKIRIM'
                );


                // =================================================
                // AMBIL NILAI
                // =================================================

                const oldPassword =
                    passwordLama.value.trim();

                const newPassword =
                    passwordBaru.value;

                const confirmPassword =
                    konfirmasiPassword.value;


                // =================================================
                // VALIDASI PASSWORD LAMA
                // =================================================

                if (!oldPassword) {

                    tampilkanPesan(
                        'Silakan masukkan password lama.',
                        'error'
                    );

                    passwordLama.focus();

                    return;

                }


                // =================================================
                // VALIDASI PASSWORD BARU
                // =================================================

                if (!newPassword) {

                    tampilkanPesan(
                        'Silakan masukkan password baru.',
                        'error'
                    );

                    passwordBaru.focus();

                    return;

                }


                if (newPassword.length < 6) {

                    tampilkanPesan(
                        'Password baru minimal 6 karakter.',
                        'error'
                    );

                    passwordBaru.focus();

                    return;

                }


                // =================================================
                // VALIDASI KONFIRMASI
                // =================================================

                if (!confirmPassword) {

                    tampilkanPesan(
                        'Silakan konfirmasi password baru.',
                        'error'
                    );

                    konfirmasiPassword.focus();

                    return;

                }


                if (
                    newPassword !==
                    confirmPassword
                ) {

                    tampilkanPesan(
                        'Konfirmasi password baru tidak cocok.',
                        'error'
                    );

                    konfirmasiPassword.focus();

                    return;

                }


                // =================================================
                // CEGAH PASSWORD LAMA = BARU
                // =================================================

                if (
                    oldPassword ===
                    newPassword
                ) {

                    tampilkanPesan(
                        'Password baru harus berbeda dari password lama.',
                        'error'
                    );

                    passwordBaru.focus();

                    return;

                }


                // =================================================
                // KONFIRMASI USER
                // =================================================

                const yakin =
                    confirm(
                        'Apakah Anda yakin ingin mengganti password akun admin?'
                    );


                if (!yakin) {

                    return;

                }


                // =================================================
                // DISABLE BUTTON
                // =================================================

                btnSimpan.disabled = true;

                btnSimpan.innerText =
                    'Memproses...';


                hapusPesan();


                try {

                    // =============================================
                    // 1. VERIFIKASI PASSWORD LAMA
                    // =============================================

                    console.log(
                        'MEMVERIFIKASI PASSWORD LAMA...'
                    );


                    const {
                        data: loginData,
                        error: loginError

                    } =
                        await window.supabaseClient
                            .auth
                            .signInWithPassword({
                                email: email,
                                password: oldPassword
                            });


                    if (loginError) {

                        console.error(
                            'PASSWORD LAMA SALAH:',
                            loginError
                        );

                        tampilkanPesan(
                            'Password lama yang Anda masukkan salah.',
                            'error'
                        );

                        return;

                    }


                    if (!loginData?.user) {

                        console.error(
                            'USER TIDAK DITEMUKAN SETELAH VERIFIKASI'
                        );

                        tampilkanPesan(
                            'Gagal memverifikasi akun admin.',
                            'error'
                        );

                        return;

                    }


                    console.log(
                        'PASSWORD LAMA BENAR'
                    );


                    // =============================================
                    // 2. UPDATE PASSWORD
                    // =============================================

                    console.log(
                        'MENGUBAH PASSWORD...'
                    );


                    const {
                        data: updateData,
                        error: updateError

                    } =
                        await window.supabaseClient
                            .auth
                            .updateUser({
                                password:
                                    newPassword
                            });


                    if (updateError) {

                        console.error(
                            'GAGAL MENGUBAH PASSWORD:',
                            updateError
                        );

                        tampilkanPesan(
                            'Gagal mengubah password: ' +
                            updateError.message,
                            'error'
                        );

                        return;

                    }


                    console.log(
                        'PASSWORD BERHASIL DIUBAH',
                        updateData
                    );


                    // =============================================
                    // 3. BERHASIL
                    // =============================================

                    tampilkanPesan(
                        'Password berhasil diubah.',
                        'success'
                    );


                    // Kosongkan form

                    passwordLama.value = '';

                    passwordBaru.value = '';

                    konfirmasiPassword.value = '';


                    // =============================================
                    // 4. KEMBALI KE LOGIN
                    // =============================================

                    setTimeout(
                        async () => {

                            await window.supabaseClient
                                .auth
                                .signOut();

                            window.location.href =
                                'login.html';

                        },
                        2000
                    );


                } catch (error) {

                    console.error(
                        'KESALAHAN UBAH PASSWORD:',
                        error
                    );


                    tampilkanPesan(
                        'Terjadi kesalahan. Silakan coba lagi.',
                        'error'
                    );


                } finally {

                    // =============================================
                    // AKTIFKAN KEMBALI BUTTON
                    // =============================================

                    btnSimpan.disabled = false;

                    btnSimpan.innerText =
                        'Simpan Password';

                }

            }
        );


        // =====================================================
        // FUNGSI PESAN
        // =====================================================

        function tampilkanPesan(
            text,
            type
        ) {

            if (!pesan) {

                console.warn(
                    'Element pesanPassword tidak ditemukan.'
                );

                alert(text);

                return;

            }


            pesan.innerText =
                text;


            pesan.classList.remove(
                'hidden',
                'bg-red-50',
                'text-red-600',
                'border-red-200',
                'bg-green-50',
                'text-green-600',
                'border-green-200'
            );


            pesan.classList.add(
                'border'
            );


            if (type === 'success') {

                pesan.classList.add(
                    'bg-green-50',
                    'text-green-600',
                    'border-green-200'
                );

            } else {

                pesan.classList.add(
                    'bg-red-50',
                    'text-red-600',
                    'border-red-200'
                );

            }

        }


        // =====================================================
        // HAPUS PESAN
        // =====================================================

        function hapusPesan() {

            if (!pesan) return;


            pesan.innerText = '';


            pesan.classList.add(
                'hidden'
            );


            pesan.classList.remove(
                'bg-red-50',
                'text-red-600',
                'border-red-200',
                'bg-green-50',
                'text-green-600',
                'border-green-200',
                'border'
            );

        }

    }
);