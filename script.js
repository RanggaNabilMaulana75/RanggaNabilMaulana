// Menunggu sampai seluruh konten HTML dimuat
document.addEventListener('DOMContentLoaded', () => {

    // --- FITUR 1: INTERAKTIVITAS HAMBURGER MENU (Dibutuhkan di semua halaman) ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // --- FITUR 2: POPUP SELAMAT DATANG (Hanya di index.html, muncul setiap refresh) ---
    const popup = document.getElementById('welcome-popup');
    const closeBtns = document.querySelectorAll('#welcome-popup .popup-close, #welcome-popup .popup-close-btn');

    if (popup && closeBtns.length > 0) {
        
        function hidePopup() {
            popup.classList.remove('active');
        }
        
        popup.classList.add('active'); // Muncul setiap refresh

        closeBtns.forEach(btn => btn.addEventListener('click', hidePopup));

        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                hidePopup();
            }
        });
    }


    // --- FITUR 3: VALIDASI FORM KONTAK (Hanya akan jalan di kontak.html) ---
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Validasi bawaan HTML (required) akan berjalan
            if (!contactForm.checkValidity()) {
                e.preventDefault();
                alert('Harap isi semua kolom yang wajib diisi!');
                return;
            }
            
            e.preventDefault(); 
            const nama = document.getElementById('nama').value;
            alert(`Terima kasih, ${nama}! Pesan Anda telah "dikirim".\n\n(Ini adalah demo)`);
            contactForm.reset();
        });
    }

    // --- FITUR 4: MENANDAI NAVIGASI AKTIF (Dibutuhkan di semua halaman) ---
    const currentPageUrl = window.location.pathname.split('/').pop();
    const allNavLinks = document.querySelectorAll('.nav-links a');

    allNavLinks.forEach(link => {
        const linkUrl = link.getAttribute('href');
        link.classList.remove('active'); 
        
        if (linkUrl === currentPageUrl || (currentPageUrl === '' && linkUrl === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // --- DIPERBARUI TOTAL - FITUR 5: POPUP FORMULIR LAYANAN DINAMIS (Hanya di layanan.html) ---
    const layananPopup = document.getElementById('layanan-popup');
    const layananCards = document.querySelectorAll('.layanan-card');
    
    if (layananPopup && layananCards.length > 0) {
        
        const layananPopupTitle = document.getElementById('layanan-popup-title');
        const layananForm = document.getElementById('layanan-form');
        const layananFormFields = document.getElementById('layanan-form-fields');
        const layananCloseBtn = layananPopup.querySelector('.popup-close');
        
        function hideLayananPopup() {
            layananPopup.classList.remove('active');
        }
        
        layananCloseBtn.addEventListener('click', hideLayananPopup);
        
        layananPopup.addEventListener('click', (e) => {
            if (e.target === layananPopup) {
                hideLayananPopup();
            }
        });

        // Tambahkan event ke setiap kartu layanan
        layananCards.forEach(card => {
            card.addEventListener('click', () => {
                const serviceID = card.getAttribute('data-service');
                let formHTML = ''; 
                let popupTitle = '';

                // Hapus field lama sebelum menambah yang baru
                layananFormFields.innerHTML = '';
                layananForm.reset(); // Bersihkan field dasar (Nama, Email)

                // Buat field form spesifik berdasarkan serviceID
                switch (serviceID) {
                    case 'kependudukan':
                        popupTitle = 'Formulir Layanan Kependudukan';
                        // Sesuai permintaan Anda: NIK, Nama (sudah ada), Alamat, dan pilihan layanan
                        formHTML = `
                            <div class="form-group">
                                <label for="layanan-nik">Nomor Induk Kependudukan (NIK)</label>
                                <input type="number" id="layanan-nik" name="nik" placeholder="Masukkan 16 digit NIK Anda" required>
                            </div>
                            <div class="form-group">
                                <label for="layanan-jenis">Pilih Jenis Layanan</label>
                                <select id="layanan-jenis" name="jenis_layanan" required>
                                    <option value="" disabled selected>-- Pilih salah satu --</option>
                                    <option value="KTP">Urus KTP (Baru/Perpanjang/Hilang)</option>
                                    <option value="KK">Urus Kartu Keluarga (Baru/Perubahan Data)</option>
                                    <option value="Akta">Urus Akta Kelahiran</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="layanan-alamat">Alamat Lengkap (Sesuai KTP)</label>
                                <textarea id="layanan-alamat" name="alamat" rows="3" placeholder="Masukkan alamat lengkap Anda..." required></textarea>
                            </div>
                        `;
                        break;
                    case 'kesehatan':
                        popupTitle = 'Formulir Layanan Kesehatan';
                        // Sesuai permintaan Anda: Formulir kesehatan
                        formHTML = `
                            <div class="form-group">
                                <label for="layanan-bpjs">Nomor BPJS (jika ada)</label>
                                <input type="number" id="layanan-bpjs" name="bpjs" placeholder="Masukkan nomor BPJS Anda">
                            </div>
                            <div class="form-group">
                                <label for="layanan-faskes">Pilih Faskes (Fasilitas Kesehatan)</label>
                                <select id="layanan-faskes" name="faskes" required>
                                    <option value="" disabled selected>-- Pilih Faskes --</option>
                                    <option value="RSUD Sumedang">RSUD Sumedang</option>
                                    <option value="Puskesmas Tanjungsari">Puskesmas Tanjungsari</option>
                                    <option value="Klinik Harapan Sehat">Klinik Harapan Sehat</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="layanan-keluhan">Keluhan Singkat (jika mendaftar berobat)</label>
                                <textarea id="layanan-keluhan" name="keluhan" rows="3" placeholder="cth: Demam dan batuk selama 3 hari..."></textarea>
                            </div>
                        `;
                        break;
                    case 'perizinan':
                        popupTitle = 'Formulir Layanan Perizinan';
                        // Sesuai permintaan Anda: Formulir perizinan
                        formHTML = `
                            <div class="form-group">
                                <label for="layanan-nama-usaha">Nama Usaha</label>
                                <input type="text" id="layanan-nama-usaha" name="nama_usaha" placeholder="cth: Warung Nasi Ibu Rangga" required>
                            </div>
                            <div class="form-group">
                                <label for="layanan-jenis-usaha">Jenis Usaha (SIUP)</label>
                                <input type="text" id="layanan-jenis-usaha" name="jenis_usaha" placeholder="cth: Kuliner, Fashion, Jasa Online" required>
                            </div>
                            <div class="form-group">
                                <label for="layanan-alamat-usaha">Alamat Lengkap Usaha</label>
                                <textarea id="layanan-alamat-usaha" name="alamat_usaha" rows="3" placeholder="Masukkan alamat lengkap tempat usaha..." required></textarea>
                            </div>
                        `;
                        break;
                }

                layananFormFields.innerHTML = formHTML;
                layananPopupTitle.textContent = popupTitle;
                layananPopup.classList.add('active');
            });
        });
        
        // Event untuk submit form di dalam popup
        layananForm.addEventListener('submit', (e) => {
            // Validasi bawaan HTML (required) akan berjalan
            if (!layananForm.checkValidity()) {
                e.preventDefault();
                alert('Harap isi semua kolom yang wajib diisi!');
                return;
            }
            
            e.preventDefault();
            const nama = document.getElementById('layanan-nama').value;
            const service = layananPopupTitle.textContent;
            
            alert(`Terima kasih, ${nama}!\n\nPengajuan Anda untuk ${service} telah "diterima".\nTim kami akan segera memprosesnya.\n\n(Ini adalah demo)`);
            
            layananForm.reset(); 
            layananFormFields.innerHTML = ''; 
            hideLayananPopup(); 
        });
    }

});