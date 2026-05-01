/**
 * Data Dummy Provinsi Indonesia
 */
const daftarProvinsi = [
    "Aceh", "Sumatera Utara", "Sumatera Barat", "Riau", "Kepulauan Riau", "Jambi", "Sumatera Selatan", "Kepulauan Bangka Belitung", "Bengkulu", "Lampung",
    "DKI Jakarta", "Banten", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur",
    "Bali", "Nusa Tenggara Barat", "Nusa Tenggara Timur",
    "Kalimantan Barat", "Kalimantan Tengah", "Kalimantan Selatan", "Kalimantan Timur", "Kalimantan Utara",
    "Sulawesi Utara", "Gorontalo", "Sulawesi Tengah", "Sulawesi Barat", "Sulawesi Selatan", "Sulawesi Tenggara",
    "Maluku", "Maluku Utara",
    "Papua Barat", "Papua", "Papua Selatan", "Papua Tengah", "Papua Pegunungan", "Papua Barat Daya"
];

/**
 * State Login
 */
let currentUserRole = null; // 'pelamar' | 'perekrut'
let currentUser = null;

/**
 * Data Dummy Kandidat (Pelamar)
 */
const dataPelamar = [
    { id: 1, nama: "Budi Santoso", umur: 21, foto: "https://ui-avatars.com/api/?name=Budi+Santoso&background=random", edu: "S1 Teknik Informatika - ITB", exp: "Magang Frontend Dev (3 Bulan)", skill: ["HTML", "CSS", "JavaScript", "React"], desc: "Mahasiswa tingkat akhir yang memiliki minat besar dalam pengembangan antarmuka pengguna web dan aplikasi mobile." },
    { id: 2, nama: "Siti Aminah", umur: 20, foto: "https://ui-avatars.com/api/?name=Siti+Aminah&background=random", edu: "S1 Ilmu Komunikasi - Unpad", exp: "Staff Divisi PR BEM Fakultas", skill: ["Copywriting", "Public Speaking", "Canva"], desc: "Berpengalaman dalam mengelola campaign media sosial kampus dan suka menulis artikel untuk blog." },
    { id: 3, nama: "Andi Saputra", umur: 22, foto: "https://ui-avatars.com/api/?name=Andi+Saputra&background=random", edu: "S1 Manajemen - UI", exp: "Ketua Himpunan Mahasiswa", skill: ["Leadership", "Manajemen Waktu", "Negosiasi"], desc: "Aktif berorganisasi dan mencari kesempatan untuk belajar dalam bidang Business Development." }
];

let dataFeed = [
    { id: 1, pelamarId: 1, tipe: "text", content: "Halo! Saya Budi, saya sedang mencari kesempatan magang sebagai Frontend Developer di area Jakarta atau Remote. Jika ada perusahaan yang membuka lowongan, mohon info ya!", date: "2026-05-01" },
    { id: 2, pelamarId: 2, tipe: "cv", content: "Siti_Aminah_CV.pdf", date: "2026-04-28" }
];

/**
 * Data Dummy Jasa Mahasiswa
 */
const dataJasa = [
    { id: 1, nama: "Desain Logo & Branding", mhs: "Budi Santoso", jurusan: "DKV", rating: 4.8, harga: 150000, kategori: "desain", img: "bx-palette", univ: "Universitas Indonesia", semester: 6, exp: "2 tahun freelance", skill: "Illustrator, Photoshop" },
    { id: 2, nama: "Editing Video YouTube", mhs: "Siti Aminah", jurusan: "Ilmu Komunikasi", rating: 4.9, harga: 200000, kategori: "video", img: "bx-video", univ: "Universitas Padjadjaran", semester: 4, exp: "Editor di Kampus TV", skill: "Premiere Pro, After Effects" },
    { id: 3, nama: "Jasa Pengetikan & Format Makalah", mhs: "Rina Wati", jurusan: "Sastra Indonesia", rating: 4.5, harga: 25000, kategori: "admin", img: "bx-file", univ: "Universitas Gadjah Mada", semester: 2, exp: "Terbiasa membuat jurnal", skill: "Ms Word, Mendeley" },
    { id: 4, nama: "Pembuatan Website Landing Page", mhs: "Andi Saputra", jurusan: "Teknik Informatika", rating: 5.0, harga: 500000, kategori: "web", img: "bx-code-alt", univ: "Institut Teknologi Bandung", semester: 8, exp: "Mengerjakan 10+ project klien", skill: "HTML, CSS, JS, React" },
    { id: 5, nama: "Admin Social Media", mhs: "Dewi Lestari", jurusan: "Manajemen", rating: 4.7, harga: 300000, kategori: "admin", img: "bx-mobile", univ: "Universitas Brawijaya", semester: 5, exp: "Admin akun BEM Kampus", skill: "Copywriting, Canva" },
    { id: 6, nama: "Fotografi Produk", mhs: "Rio Dewanto", jurusan: "Fotografi", rating: 4.9, harga: 250000, kategori: "desain", img: "bx-camera", univ: "ISI Yogyakarta", semester: 7, exp: "Freelance fotografer UMKM", skill: "Photography, Lightroom" },
    { id: 7, nama: "Penerjemah Jurnal Inggris-Indo", mhs: "Putri Dian", jurusan: "Sastra Inggris", rating: 4.8, harga: 50000, kategori: "admin", img: "bx-world", univ: "Universitas Diponegoro", semester: 6, exp: "Toefl 600", skill: "Translation, Proofreading" },
    { id: 8, nama: "Tutor Matematika & Fisika", mhs: "Fajar Siddiq", jurusan: "Fisika Murni", rating: 4.6, harga: 100000, kategori: "tutor", img: "bx-math", univ: "Institut Teknologi Sepuluh Nopember", semester: 5, exp: "Tutor bimbel swasta", skill: "Matematika, Fisika" }
];

/**
 * Data Dummy Lowongan Magang
 */
let dataMagang = [
    { id: 1, perusahaan: "PT Telkom Indonesia", posisi: "Digital Marketing Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Hybrid", durasi: "3 Bulan", gaji: 2500000, deadline: "2026-06-15", desc: "Membantu campaign digital, SEO, dan social media perusahaan.", syarat: "Mahasiswa aktif S1 semua jurusan, passion di marketing.", benefit: "Mentoring, Sertifikat BUMN, Uang Saku." },
    { id: 2, perusahaan: "Shopee", posisi: "UI UX Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Onsite", durasi: "6 Bulan", gaji: 3000000, deadline: "2026-05-30", desc: "Riset pengguna, membuat wireframe dan mockup high fidelity.", syarat: "Mahasiswa DKV/IT, portfolio required.", benefit: "MacBook dipinjamkan, Makan Siang, Sertifikat." },
    { id: 3, perusahaan: "Gojek", posisi: "Data Analyst Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Hybrid", durasi: "3 Bulan", gaji: 4000000, deadline: "2026-05-20", desc: "Membantu tim data dalam query SQL dan visualisasi di Tableau.", syarat: "Bisa SQL, Python dasar, mahasiswa semester 6+.", benefit: "Exposure data besar, Mentoring eksklusif." },
    { id: 4, perusahaan: "Tokopedia", posisi: "Business Dev Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "WFH", durasi: "3 Bulan", gaji: 2000000, deadline: "2026-06-01", desc: "Riset market dan approach partner potensial UMKM.", syarat: "Komunikasi bagus, negosiasi, Ms Excel.", benefit: "Flexible working hours, Sertifikat." },
    { id: 5, perusahaan: "TechStartup", posisi: "Web Developer Intern", lokasi: "Bandung", provinsi: "Jawa Barat", tipe: "WFH", durasi: "6 Bulan", gaji: 1500000, deadline: "2026-05-15", desc: "Ikut mengembangkan dashboard admin intern menggunakan React.", syarat: "Paham JS, HTML, CSS, punya project referensi.", benefit: "Sertifikat, Peluang diangkat fulltime." },
    { id: 6, perusahaan: "Unilever", posisi: "HR Intern", lokasi: "Tangerang", provinsi: "Banten", tipe: "Onsite", durasi: "3 Bulan", gaji: 3500000, deadline: "2026-06-10", desc: "Support proses rekrutmen dan screening CV.", syarat: "Mahasiswa Psikologi/Manajemen SDM.", benefit: "Free lunch, fasilitas gym, mentoring." },
    { id: 7, perusahaan: "Ruangguru", posisi: "Content Writer Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Hybrid", durasi: "3 Bulan", gaji: 2000000, deadline: "2026-05-25", desc: "Menulis artikel edukasi untuk blog Ruangguru.", syarat: "Suka menulis, paham dasar SEO.", benefit: "Sertifikat, Akses kelas gratis." },
    { id: 8, perusahaan: "Traveloka", posisi: "Graphic Design Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Hybrid", durasi: "3 Bulan", gaji: 2500000, deadline: "2026-06-05", desc: "Membuat aset visual untuk banner aplikasi.", syarat: "Menguasai AI dan PS, kreatif.", benefit: "Sertifikat, Mentoring." },
    { id: 9, perusahaan: "Bank Mandiri", posisi: "Finance Intern", lokasi: "Jakarta", provinsi: "DKI Jakarta", tipe: "Onsite", durasi: "6 Bulan", gaji: 3500000, deadline: "2026-05-10", desc: "Membantu rekap laporan keuangan harian.", syarat: "Mahasiswa Akuntansi/Finance semester akhir.", benefit: "Uang saku, Sertifikat BUMN." },
    { id: 10, perusahaan: "AgriTech", posisi: "Field Operation Intern", lokasi: "Bogor", provinsi: "Jawa Barat", tipe: "Onsite", durasi: "3 Bulan", gaji: 1500000, deadline: "2026-07-01", desc: "Support operasional logistik di gudang.", syarat: "Fisik prima, cekatan.", benefit: "Uang makan, Sertifikat." }
];

const dataArtikel = [
    { title: "Cara Bikin CV ATS Friendly 2026", cat: "Tips Karier", img: "bx-file" },
    { title: "Rahasia Lolos Interview Magang Startup", cat: "Interview", img: "bx-conversation" },
    { title: "Skill Wajib Mahasiswa di Era AI", cat: "Skill", img: "bx-brain" },
    { title: "Cara Dapet Client Pertama di Freelance", cat: "Freelance", img: "bx-briefcase" },
    { title: "Personal Branding Gila-gilaan di LinkedIn", cat: "Branding", img: "bxl-linkedin-square" },
    { title: "Tips Manajemen Waktu Kuliah Sambil Kerja", cat: "Tips Karier", img: "bx-time-five" }
];

const dataTestimoni = [
    { nama: "Rizky Firmansyah", univ: "Universitas Brawijaya", rating: 5, text: "Awalnya iseng tawar jasa desain, bulan pertama langsung dapet 3 klien lokal! Sistem ordernya gampang banget di MahasiswaHub." },
    { nama: "Nadia Utami", univ: "Universitas Indonesia", rating: 5, text: "Berkat MahasiswaHub saya diterima magang UI/UX intern di startup unicorn. Proses lamarnya cepat dan transparan." },
    { nama: "Faisal", univ: "Telkom University", rating: 4.5, text: "Portofolio builder-nya kerennn! Ga nyangka generate CV gampang banget dan langsung dipakai melamar magang sukses." },
    { nama: "Sarah", univ: "ITB", rating: 5, text: "Sangat direkomendasikan untuk mahasiswa yang mau cari uang tambahan tanpa ganggu jadwal kuliah." },
    { nama: "Budi", univ: "UGM", rating: 4.8, text: "UI website-nya sangat modern dan mudah dimengerti. Saya menemukan banyak freelancer berbakat untuk tugas akhir saya." }
];

/**
 * Format Rupiah
 */
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}

/**
 * Render Cards
 */
function renderJasa(data) {
    const grid = document.getElementById("jasaGrid");
    grid.innerHTML = data.map(j => `
        <div class="action-card">
            <div class="card-header">
                <div class="card-avatar"><i class='bx ${j.img}'></i></div>
                <div class="card-title-group">
                    <h4>${j.nama}</h4>
                    <p>${j.mhs} - ${j.jurusan}</p>
                </div>
            </div>
            <div class="card-body">
                <div class="badge-group">
                    <span class="badge"><i class='bx bxs-star'></i> ${j.rating}</span>
                    <span class="badge" style="text-transform: capitalize;">${j.kategori}</span>
                </div>
                <p class="card-price">${formatRupiah(j.harga)}</p>
            </div>
            <div class="card-footer">
                <button class="btn-secondary" onclick="openJasaDetail(${j.id})">Detail</button>
                <button class="btn-primary" onclick="openPesanJasa(${j.id}, '${j.nama}')">Pesan</button>
            </div>
        </div>
    `).join("");
}

function renderMagang(data) {
    const grid = document.getElementById("magangGrid");
    grid.innerHTML = data.map(m => `
        <div class="action-card">
            <div class="card-header">
                <div class="card-avatar"><i class='bx bxs-buildings'></i></div>
                <div class="card-title-group">
                    <h4>${m.posisi}</h4>
                    <p>${m.perusahaan}</p>
                </div>
            </div>
            <div class="card-body">
                <div class="badge-group">
                    <span class="badge"><i class='bx bx-map'></i> ${m.lokasi}</span>
                    <span class="badge" style="background:var(--bg-alt); color:var(--text-main);"><i class='bx bx-map-pin'></i> ${m.provinsi}</span>
                    <span class="badge"><i class='bx bx-briefcase'></i> ${m.tipe}</span>
                    <span class="badge"><i class='bx bx-time'></i> ${m.durasi}</span>
                </div>
                <p><strong>Gaji:</strong> ${formatRupiah(m.gaji)}</p>
                <p class="text-small text-muted mt-2">Deadline: ${new Date(m.deadline).toLocaleDateString('id-ID')}</p>
            </div>
            <div class="card-footer">
                <button class="btn-secondary" onclick="openMagangDetail(${m.id})">Detail</button>
                <button class="btn-primary" onclick="openModal('modalApply')">Lamar</button>
            </div>
        </div>
    `).join("");
}

function renderArtikel() {
    const grid = document.getElementById("artikelGrid");
    grid.innerHTML = dataArtikel.map(a => `
        <div class="card text-center">
            <div class="icon" style="font-size: 3rem; color: var(--primary-color); margin-bottom: 1rem;"><i class='bx ${a.img}'></i></div>
            <span class="badge mb-2 d-inline-block">${a.cat}</span>
            <h4 class="mt-2">${a.title}</h4>
            <a href="#" class="btn-secondary mt-4 w-100">Baca Artikel</a>
        </div>
    `).join("");
}

function renderTestimoni() {
    const container = document.getElementById("testimoniContainer");
    container.innerHTML = dataTestimoni.map(t => {
        let stars = "";
        for(let i=0; i<Math.floor(t.rating); i++) stars += "<i class='bx bxs-star'></i>";
        return `
        <div class="testimoni-card">
            <div class="rating">${stars}</div>
            <p>"${t.text}"</p>
            <div class="mt-4" style="display:flex; gap:10px; align-items:center;">
                <div class="card-avatar"><i class='bx bxs-user'></i></div>
                <div>
                    <h4>${t.nama}</h4>
                    <span class="text-muted text-small">${t.univ}</span>
                </div>
            </div>
        </div>
    `}).join("");
}

/**
 * Filter and Sort Handlers
 */
document.getElementById("searchJasa").addEventListener("input", (e) => filterJasa());
document.getElementById("filterKategori").addEventListener("change", (e) => filterJasa());
document.getElementById("sortJasa").addEventListener("change", (e) => filterJasa());

function filterJasa() {
    let q = document.getElementById("searchJasa").value.toLowerCase();
    let c = document.getElementById("filterKategori").value;
    let s = document.getElementById("sortJasa").value;

    let filtered = dataJasa.filter(j => 
        j.nama.toLowerCase().includes(q) && (c === "all" || j.kategori === c)
    );

    if(s === "murah") filtered.sort((a,b) => a.harga - b.harga);
    else if(s === "rating") filtered.sort((a,b) => b.rating - a.rating);

    renderJasa(filtered);
}

document.getElementById("searchMagang").addEventListener("input", (e) => filterMagang());
document.getElementById("filterTipe").addEventListener("change", (e) => filterMagang());
document.getElementById("filterProvinsi").addEventListener("change", (e) => filterMagang());
document.getElementById("sortMagang").addEventListener("change", (e) => filterMagang());

function filterMagang() {
    let q = document.getElementById("searchMagang").value.toLowerCase();
    let t = document.getElementById("filterTipe").value;
    let p = document.getElementById("filterProvinsi").value;
    let s = document.getElementById("sortMagang").value;

    let filtered = dataMagang.filter(m => 
        (m.posisi.toLowerCase().includes(q) || m.perusahaan.toLowerCase().includes(q)) && 
        (t === "all" || m.tipe === t) &&
        (p === "all" || m.provinsi === p)
    );

    if(s === "deadline") filtered.sort((a,b) => new Date(a.deadline) - new Date(b.deadline));
    else if(s === "gaji") filtered.sort((a,b) => b.gaji - a.gaji);

    renderMagang(filtered);
}

/**
 * Modals
 */
function openModal(id) {
    document.getElementById(id).classList.add("show");
}
function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

function openJasaDetail(id) {
    const j = dataJasa.find(x => x.id === id);
    const html = `
        <div class="text-center mb-4">
            <div class="card-avatar" style="width: 80px; height: 80px; font-size: 3rem; margin: 0 auto 10px;"><i class='bx ${j.img}'></i></div>
            <h2>${j.nama}</h2>
            <p class="text-muted">${j.mhs} - ${j.univ} (Semester ${j.semester})</p>
        </div>
        <hr style="border-color: var(--border-color); margin: 20px 0;">
        <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
                <h4>Pengalaman</h4>
                <p>${j.exp}</p>
            </div>
            <div>
                <h4>Skill Utama</h4>
                <p>${j.skill}</p>
            </div>
        </div>
        <div class="mt-4 p-3 bg-light rounded" style="border-radius:8px">
            <h3 class="text-center" style="color:var(--primary-color)">${formatRupiah(j.harga)}</h3>
        </div>
        <button class="btn-primary w-100 mt-4" onclick="closeModal('modalJasa'); openPesanJasa(${j.id}, '${j.nama}')">Pesan Jasa Ini Sekarang</button>
    `;
    document.getElementById("modalJasaBody").innerHTML = html;
    openModal('modalJasa');
}

function openPesanJasa(id, nama) {
    document.getElementById("bookingJasaName").value = nama;
    openModal("modalBooking");
}

function openMagangDetail(id) {
    const m = dataMagang.find(x => x.id === id);
    const html = `
        <div class="text-center mb-4">
            <div class="card-avatar" style="width: 80px; height: 80px; font-size: 3rem; margin: 0 auto 10px;"><i class='bx bxs-buildings'></i></div>
            <h2>${m.posisi}</h2>
            <p class="text-muted">${m.perusahaan} (${m.lokasi})</p>
        </div>
        <div class="badge-group justify-content-center">
            <span class="badge">${m.tipe}</span>
            <span class="badge">${m.durasi}</span>
            <span class="badge">Deadline: ${new Date(m.deadline).toLocaleDateString()}</span>
        </div>
        <hr style="border-color: var(--border-color); margin: 20px 0;">
        <div class="mb-3">
            <h4>Deskripsi Kerja</h4>
            <p>${m.desc}</p>
        </div>
        <div class="mb-3">
            <h4>Persyaratan</h4>
            <p>${m.syarat}</p>
        </div>
        <div class="mb-3">
            <h4>Benefit/Uang Saku</h4>
            <p>${m.benefit} (<strong>${formatRupiah(m.gaji)}</strong>)</p>
        </div>
        <button class="btn-primary w-100 mt-4" onclick="closeModal('modalMagang'); openModal('modalApply')">Apply Magang Ini Sekarang</button>
    `;
    document.getElementById("modalMagangBody").innerHTML = html;
    openModal('modalMagang');
}

/**
 * Toast Notification
 */
function showToast(message) {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class='bx bx-check-circle' style='color:#22c55e; font-size:1.5rem'></i> <span>${message}</span>`;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add("hide");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function submitForm(event, successMsg, modalIdToClose) {
    event.preventDefault();
    showToast(successMsg);
    if(modalIdToClose) closeModal(modalIdToClose);
    event.target.reset();
}

/**
 * Chat Simulation
 */
function sendMessage() {
    const input = document.getElementById("chatInput");
    const val = input.value.trim();
    if(val) {
        const body = document.getElementById("chatBody");
        body.innerHTML += `<div class="message sent">${val}</div>`;
        input.value = "";
        body.scrollTop = body.scrollHeight;
        
        // Auto reply
        setTimeout(() => {
            body.innerHTML += `<div class="message received">Baik, saya sedang proses ya. Harap tunggu sebentar. 😊</div>`;
            body.scrollTop = body.scrollHeight;
        }, 1500);
    }
}

/**
 * Formal CV Builder Logic
 */
function generateFormalCV(event) {
    event.preventDefault();
    
    // Data Diri
    document.getElementById('cvRenderName').textContent = document.getElementById('cvInputName').value;
    document.getElementById('cvRenderTitle').textContent = document.getElementById('cvInputTitle').value;
    document.getElementById('cvRenderPhone').textContent = document.getElementById('cvInputPhone').value;
    document.getElementById('cvRenderEmail').textContent = document.getElementById('cvInputEmail').value;
    document.getElementById('cvRenderAddress').textContent = document.getElementById('cvInputAddress').value;
    
    const linkVal = document.getElementById('cvInputLink').value;
    document.getElementById('cvRenderLink').textContent = linkVal ? linkVal : "Tidak ada link";
    document.getElementById('cvRenderAbout').textContent = document.getElementById('cvInputAbout').value;

    // Pendidikan
    document.getElementById('cvRenderEduSchool').textContent = document.getElementById('cvInputEduSchool').value;
    document.getElementById('cvRenderEduMajor').textContent = document.getElementById('cvInputEduMajor').value;
    document.getElementById('cvRenderEduDate').textContent = `${document.getElementById('cvInputEduStart').value} - ${document.getElementById('cvInputEduEnd').value}`;

    // Pengalaman
    document.getElementById('cvRenderExpCompany').textContent = document.getElementById('cvInputExpCompany').value;
    document.getElementById('cvRenderExpTitle').textContent = document.getElementById('cvInputExpTitle').value;
    document.getElementById('cvRenderExpDate').textContent = `${document.getElementById('cvInputExpStart').value} - ${document.getElementById('cvInputExpEnd').value}`;
    document.getElementById('cvRenderExpDesc').textContent = document.getElementById('cvInputExpDesc').value;

    // Keahlian
    const skills = document.getElementById('cvInputSkills').value.split(',');
    const skillsList = document.getElementById('cvRenderSkills');
    skillsList.innerHTML = '';
    skills.forEach(skill => {
        if(skill.trim()) {
            const li = document.createElement('li');
            li.textContent = skill.trim();
            skillsList.appendChild(li);
        }
    });

    // Foto Profil
    const photoInput = document.getElementById('cvInputPhoto');
    if(photoInput.files && photoInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('cvRenderPhoto').src = e.target.result;
            // Buka Modal Setelah Foto Diload
            closeModal('modalCvBuilder');
            openModal('cvModal');
            showToast("CV Formal berhasil dibuat!");
        }
        reader.readAsDataURL(photoInput.files[0]);
    } else {
        closeModal('modalCvBuilder');
        openModal('cvModal');
        showToast("CV Formal berhasil dibuat!");
    }
}

function printCV() {
    window.print();
}

/**
 * FAQ Accordion
 */
document.querySelectorAll(".accordion-header").forEach(header => {
    header.addEventListener("click", () => {
        const item = header.parentElement;
        const isActive = item.classList.contains("active");
        
        document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("active"));
        if(!isActive) item.classList.add("active");
    });
});

/**
 * Dark Mode Toggle
 */
const themeToggle = document.getElementById("themeToggle");
const currentTheme = localStorage.getItem("theme");

if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.innerHTML = "<i class='bx bx-sun'></i>";
}

themeToggle.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");
    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
        themeToggle.innerHTML = "<i class='bx bx-moon'></i>";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        themeToggle.innerHTML = "<i class='bx bx-sun'></i>";
    }
    // Re-render charts for color visibility if implemented
});

/**
 * Scroll Functionality & Animations
 */
window.addEventListener("scroll", () => {
    // Sticky Navbar
    const navbar = document.getElementById("navbar");
    if(window.scrollY > 50) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");

    // Back to top button
    const backBtn = document.getElementById("backToTop");
    if(window.scrollY > 500) backBtn.style.display = "flex";
    else backBtn.style.display = "none";

    // Scroll Reveal
    document.querySelectorAll(".section-reveal").forEach(sec => {
        const secTop = sec.getBoundingClientRect().top;
        if(secTop < window.innerHeight - 100) {
            sec.classList.add("active");
        }
    });

    // Active Nav Links
    let current = "";
    document.querySelectorAll("section[id]").forEach(sec => {
        if(window.scrollY >= sec.offsetTop - 150) {
            current = sec.getAttribute("id");
        }
    });
    document.querySelectorAll(".nav-links a").forEach(li => {
        li.classList.remove("active");
        if(li.getAttribute("href") === "#" + current) li.classList.add("active");
    });
});

document.getElementById("backToTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Mobile menu toggle
document.getElementById("hamburger").addEventListener("click", () => {
    document.getElementById("navMenu").classList.toggle("active");
});
document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", () => {
        document.getElementById("navMenu").classList.remove("active");
    });
});

/**
 * Chart.js Initialization
 */
function initCharts() {
    const primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
    const bgAlt = getComputedStyle(document.documentElement).getPropertyValue('--bg-alt').trim();

    // User Chart
    const ctx1 = document.getElementById('userChart').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
            datasets: [{
                label: 'Pertumbuhan Pengguna Baru',
                data: [120, 190, 300, 500, 800, 1200],
                borderColor: primary,
                tension: 0.4,
                fill: true,
                backgroundColor: 'rgba(37, 99, 235, 0.1)'
            }]
        },
        options: { responsive: true }
    });

    // Kategori Chart
    const ctx2 = document.getElementById('kategoriChart').getContext('2d');
    new Chart(ctx2, {
        type: 'doughnut',
        data: {
            labels: ['Desain', 'Admin', 'Web Dev', 'Tutor', 'Video'],
            datasets: [{
                data: [35, 25, 20, 10, 10],
                backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe']
            }]
        },
        options: { responsive: true }
    });

    // Lowongan Chart
    const ctx3 = document.getElementById('lowonganChart').getContext('2d');
    new Chart(ctx3, {
        type: 'bar',
        data: {
            labels: ['Tech', 'Marketing', 'Data', 'Finance', 'Desain'],
            datasets: [{
                label: 'Lowongan Tersedia',
                data: [65, 45, 30, 25, 40],
                backgroundColor: primary,
                borderRadius: 4
            }]
        },
        options: { responsive: true }
    });
}

/**
 * Counter Animation
 */
function runCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        counter.innerText = '0';
        const target = +counter.getAttribute('data-target');
        const updateCounter = () => {
            const c = +counter.innerText;
            const increment = target / 200;
            if (c < target) {
                counter.innerText = `${Math.ceil(c + increment)}`;
                setTimeout(updateCounter, 10);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}

/**
 * Initialize all functions
 */
window.addEventListener("load", () => {
    // Populate Provinsi Filters & Forms
    const filterProv = document.getElementById("filterProvinsi");
    const jpProv = document.getElementById("jpProvinsi");
    if (filterProv && jpProv) {
        let provOptions = "";
        daftarProvinsi.forEach(prov => {
            provOptions += `<option value="${prov}">${prov}</option>`;
        });
        filterProv.innerHTML += provOptions;
        jpProv.innerHTML = provOptions;
    }

    setTimeout(() => {
        const loader = document.getElementById("loading");
        loader.style.opacity = "0";
        setTimeout(() => loader.style.display = "none", 500);
        
        // Trigger reveal animations and counters
        document.querySelectorAll(".section-reveal").forEach(sec => {
            if(sec.getBoundingClientRect().top < window.innerHeight) {
                sec.classList.add("active");
            }
        });
        runCounters();
        initCharts();
    }, 1500);

    renderJasa(dataJasa);
    renderMagang(dataMagang);
    renderArtikel();
    renderTestimoni();
    renderKandidat(); // new
});

// Contact Form submission dummy
document.getElementById("contactForm").addEventListener("submit", function(e) {
    submitForm(e, "Pesan Anda berhasil dikirim ke tim MahasiswaHub!");
});

/**
 * Handle Login & Role Management
 */
function handleLogin(event) {
    event.preventDefault();
    const role = document.getElementById('loginRole').value;
    currentUserRole = role;
    
    // Simulate finding user
    if (role === 'pelamar') {
        currentUser = dataPelamar[0]; // Budi
    } else {
        currentUser = { nama: "PT Tech Indo", role: "perekrut" };
    }

    showToast(`Berhasil Login sebagai ${role.toUpperCase()}`);
    closeModal('loginModal');

    // Show Dashboard Nav
    document.getElementById('navDashboard').style.display = 'block';
    const dashSection = document.getElementById('dashboard');
    dashSection.style.display = 'block';
    
    // Render Dashboards
    renderDashboard();
    
    // Scroll to dashboard
    dashSection.scrollIntoView({ behavior: 'smooth' });
}

function renderDashboard() {
    const container = document.getElementById('dashboardContainer');
    if (currentUserRole === 'pelamar') {
        container.innerHTML = `
            <div class="section-header">
                <h2>Dashboard <span class="highlight">Pelamar</span></h2>
                <p>Selamat datang, ${currentUser.nama}. Kelola profil dan kirim CV Anda di sini.</p>
            </div>
            <div class="dashboard-content-wrapper">
                <div class="profile-progress card">
                    <div class="progress-info">
                        <h4>Kelengkapan Profil Anda</h4>
                        <span>90%</span>
                    </div>
                    <div class="progress-bar-container">
                        <div class="progress-bar-fill" style="width: 90%;"></div>
                    </div>
                </div>

                <div class="dashboard-stats mt-2">
                    <div class="stat-card">
                        <div class="icon blue"><i class='bx bx-send'></i></div>
                        <h3>5</h3>
                        <p>Lamaran Dikirim</p>
                    </div>
                    <div class="stat-card">
                        <div class="icon purple"><i class='bx bx-book-content'></i></div>
                        <h3>2</h3>
                        <p>Postingan Publik</p>
                    </div>
                </div>

                <div class="feed-post-form mt-4">
                    <h3>Bagikan Profil atau CV Anda</h3>
                    <p class="text-muted text-small mb-3">Postingan Anda akan dilihat oleh perekrut yang mencari talenta.</p>
                    <form onsubmit="submitFeedPost(event)">
                        <div class="form-group">
                            <label>Jenis Postingan</label>
                            <select id="feedType" onchange="toggleFeedInput()">
                                <option value="text">Perkenalan Diri (Teks)</option>
                                <option value="cv">Upload CV Baru (PDF)</option>
                            </select>
                        </div>
                        <div class="form-group" id="feedInputContainer">
                            <textarea id="feedText" rows="3" placeholder="Halo, saya siap bekerja..."></textarea>
                        </div>
                        <button type="submit" class="btn-primary w-100"><i class='bx bx-paper-plane'></i> Posting Sekarang</button>
                    </form>
                </div>
            </div>
        `;
    } else if (currentUserRole === 'perekrut') {
        container.innerHTML = `
            <div class="section-header">
                <h2>Dashboard <span class="highlight">Perekrut</span></h2>
                <p>Selamat datang, ${currentUser.nama}. Kelola lowongan dan cari kandidat terbaik.</p>
            </div>
            <div class="dashboard-content-wrapper">
                <div class="dashboard-stats">
                    <div class="stat-card">
                        <div class="icon green"><i class='bx bx-briefcase-alt-2'></i></div>
                        <h3>3</h3>
                        <p>Lowongan Aktif</p>
                    </div>
                    <div class="stat-card">
                        <div class="icon gold"><i class='bx bxs-user-detail'></i></div>
                        <h3>120</h3>
                        <p>Total Pelamar</p>
                    </div>
                </div>

                <div class="mt-4 text-center card">
                    <h3>Butuh Talenta Baru?</h3>
                    <p class="text-muted mb-3">Buat lowongan magang atau pekerjaan untuk mahasiswa sekarang.</p>
                    <button class="btn-primary btn-lg" onclick="openModal('modalJobPosting')"><i class='bx bx-plus'></i> Buat Lowongan Baru</button>
                </div>
                
                <div class="mt-4">
                    <h3>Akses Kandidat Potensial</h3>
                    <p class="text-muted">Lihat mahasiswa yang mengunggah CV mereka di Portal Kandidat.</p>
                    <a href="#kandidat" class="btn-secondary mt-2">Pergi ke Portal Kandidat</a>
                </div>
            </div>
        `;
    }
}

function toggleFeedInput() {
    const type = document.getElementById('feedType').value;
    const container = document.getElementById('feedInputContainer');
    if(type === 'text') {
        container.innerHTML = `<textarea id="feedText" rows="3" placeholder="Halo, saya siap bekerja..." required></textarea>`;
    } else {
        container.innerHTML = `<input type="file" id="feedFile" accept=".pdf" required>`;
    }
}

function submitFeedPost(event) {
    event.preventDefault();
    const type = document.getElementById('feedType').value;
    let content = "";
    if(type === 'text') {
        content = document.getElementById('feedText').value;
    } else {
        const file = document.getElementById('feedFile').files[0];
        content = file ? file.name : "CV.pdf";
    }

    const newPost = {
        id: Date.now(),
        pelamarId: currentUser.id,
        tipe: type,
        content: content,
        date: new Date().toISOString().split('T')[0]
    };
    dataFeed.unshift(newPost);
    showToast("Postingan berhasil diterbitkan!");
    event.target.reset();
    renderKandidat();
}

function submitJobPosting(event) {
    event.preventDefault();
    const newJob = {
        id: Date.now(),
        perusahaan: currentUser.nama,
        posisi: document.getElementById('jpPosisi').value,
        lokasi: "Sesuai Cabang", 
        provinsi: document.getElementById('jpProvinsi').value,
        tipe: document.getElementById('jpTipe').value,
        durasi: "Terbuka",
        gaji: document.getElementById('jpGaji').value,
        deadline: document.getElementById('jpDeadline').value,
        desc: document.getElementById('jpDesc').value,
        syarat: document.getElementById('jpSyarat').value,
        benefit: "Lengkap"
    };
    
    dataMagang.unshift(newJob);
    renderMagang(dataMagang);
    closeModal('modalJobPosting');
    showToast("Lowongan berhasil dibuat!");
    
    // scroll to magang
    document.getElementById('magang').scrollIntoView({behavior: 'smooth'});
}

/**
 * Kandidat Feed & Profile Functions
 */
function renderKandidat() {
    const grid = document.getElementById('kandidatGrid');
    if(!grid) return;
    
    grid.innerHTML = dataFeed.map(post => {
        const p = dataPelamar.find(x => x.id === post.pelamarId);
        if(!p) return '';
        
        let contentHtml = '';
        if(post.tipe === 'text') {
            contentHtml = `<p>"${post.content}"</p>`;
        } else {
            contentHtml = `<div class="p-3 bg-light rounded text-center"><i class='bx bxs-file-pdf text-danger' style='font-size:2rem; color:red;'></i><p class="mt-2"><strong>${post.content}</strong></p></div>`;
        }

        return `
            <div class="kandidat-card">
                <div class="kandidat-header">
                    <img src="${p.foto}" alt="${p.nama}" class="kandidat-photo">
                    <div class="kandidat-info">
                        <h4>${p.nama}</h4>
                        <p>${p.edu}</p>
                    </div>
                </div>
                <div class="kandidat-body">
                    <p class="text-small text-muted mb-2">Diposting: ${post.date}</p>
                    ${contentHtml}
                </div>
                <div class="kandidat-skills mb-3">
                    ${p.skill.map(s => `<span>${s}</span>`).join('')}
                </div>
                <button class="btn-secondary w-100" onclick="openProfilePelamar(${p.id})">Lihat Profil Lengkap</button>
            </div>
        `;
    }).join("");
}

function openProfilePelamar(id) {
    const p = dataPelamar.find(x => x.id === id);
    if(!p) return;
    
    const body = document.getElementById('profilePelamarBody');
    body.innerHTML = `
        <div class="profile-modal-grid">
            <div class="profile-modal-sidebar">
                <img src="${p.foto}" alt="${p.nama}">
                <button class="btn-primary w-100 mb-2"><i class='bx bxs-envelope'></i> Hubungi</button>
                <button class="btn-secondary w-100"><i class='bx bxs-download'></i> Unduh CV</button>
            </div>
            <div class="profile-modal-main">
                <h2>${p.nama}</h2>
                <div class="subtitle">${p.edu} • Umur: ${p.umur} thn</div>
                
                <div class="profile-section">
                    <h3>Tentang Saya</h3>
                    <p>${p.desc}</p>
                </div>

                <div class="profile-section">
                    <h3>Pengalaman</h3>
                    <div class="profile-item">
                        <h4>${p.exp}</h4>
                        <div class="date">Terbaru</div>
                    </div>
                </div>

                <div class="profile-section">
                    <h3>Keahlian Khusus</h3>
                    <div class="kandidat-skills" style="gap:10px;">
                        ${p.skill.map(s => `<span>${s}</span>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    openModal('modalProfilePelamar');
}

/**
 * Chat Widget & Popup Logic
 */
function toggleChatWidget() {
    document.getElementById('chatWidgetWindow').classList.toggle('active');
}

function sendWidgetMessage() {
    const input = document.getElementById('chatWidgetInput');
    const msg = input.value.trim();
    if(msg) {
        const body = document.getElementById('chatWidgetBody');
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message sent';
        msgDiv.textContent = msg;
        body.appendChild(msgDiv);
        input.value = '';
        body.scrollTop = body.scrollHeight;
        
        // Auto reply
        setTimeout(() => {
            const reply = document.createElement('div');
            reply.className = 'message received';
            reply.textContent = 'Admin MahasiswaHub akan segera membalas pesan Anda.';
            body.appendChild(reply);
            body.scrollTop = body.scrollHeight;
        }, 1500);
    }
}

// Auto show welcome popup
window.addEventListener('load', () => {
    setTimeout(() => {
        if(!localStorage.getItem('popupShown')) {
            openModal('welcomePopup');
            localStorage.setItem('popupShown', 'true');
        }
    }, 2500); // show 2.5s after load
});

/**
 * Global Search Logic
 */
document.getElementById('globalSearchInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const query = this.value.toLowerCase();
        
        // Filter Jasa
        const searchJasa = document.getElementById('searchJasa');
        if (searchJasa) {
            searchJasa.value = query;
            filterJasa();
        }
        
        // Filter Magang
        const searchMagang = document.getElementById('searchMagang');
        if (searchMagang) {
            searchMagang.value = query;
            filterMagang();
        }

        // Scroll to Jasa
        document.getElementById('jasa').scrollIntoView({ behavior: 'smooth' });
    }
});

/**
 * Update CV logic for Templates
 */
// Override the generateFormalCV to include template class
const originalGenerateFormalCV = generateFormalCV;
generateFormalCV = function(event) {
    originalGenerateFormalCV(event);
    const template = document.getElementById('cvTemplateSelect').value;
    const cvDocument = document.getElementById('cvDocument');
    cvDocument.className = `cv-document ${template}`;
};

/**
 * Surat Lamaran Logic
 */
function generateCoverLetter(event) {
    event.preventDefault();
    document.getElementById('clRenderName').textContent = document.getElementById('clInputName').value;
    document.getElementById('clRenderContact').textContent = document.getElementById('clInputContact').value;
    
    const dateOpts = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('clRenderDate').textContent = new Date().toLocaleDateString('id-ID', dateOpts);
    
    document.getElementById('clRenderCompany').textContent = document.getElementById('clInputCompany').value;
    document.getElementById('clRenderCompanyAddress').textContent = document.getElementById('clInputCompanyAddress').value;
    document.getElementById('clRenderPosition').textContent = document.getElementById('clInputPosition').value;
    document.getElementById('clRenderBody').textContent = document.getElementById('clInputBody').value;
    document.getElementById('clRenderSignName').textContent = document.getElementById('clInputName').value;
    
    closeModal('modalCoverLetter');
    openModal('clPreviewModal');
}

/**
 * Portofolio Logic
 */
function generatePortfolio(event) {
    event.preventDefault();
    
    document.getElementById('pfRenderName').textContent = document.getElementById('pfInputName').value;
    document.getElementById('pfRenderDesc').textContent = document.getElementById('pfInputDesc').value;
    
    const template = document.getElementById('pfTemplateSelect').value;
    const pfDocument = document.getElementById('pfDocument');
    const pfGrid = document.getElementById('pfRenderGrid');
    
    pfDocument.className = `pf-document ${template}`;
    pfGrid.className = `pf-grid ${template}`;
    pfGrid.innerHTML = '';
    
    for (let i = 1; i <= 3; i++) {
        const title = document.getElementById(`pfTitle${i}`);
        if (title && title.value.trim() !== '') {
            const role = document.getElementById(`pfRole${i}`).value;
            const desc = document.getElementById(`pfDesc${i}`).value;
            
            const card = document.createElement('div');
            card.className = 'pf-card';
            card.innerHTML = `
                <h3 class="pf-card-title">${title.value}</h3>
                <div class="pf-card-role">${role}</div>
                <div class="pf-card-desc">${desc}</div>
            `;
            pfGrid.appendChild(card);
        }
    }
    
    closeModal('modalPortfolio');
    openModal('pfPreviewModal');
}

/**
 * Generic Print Document Helper
 */
function printDocument(elementId) {
    window.print();
}

/**
 * PDF Merger Logic (using pdf-lib)
 */
let pdfFilesToMerge = [];

function handlePdfFiles(event) {
    const files = event.target.files;
    const list = document.getElementById('pdfFileList');
    
    for (let i = 0; i < files.length; i++) {
        pdfFilesToMerge.push(files[i]);
    }
    
    renderPdfList();
    document.getElementById('btnMergePdf').style.display = pdfFilesToMerge.length > 1 ? 'block' : 'none';
}

function renderPdfList() {
    const list = document.getElementById('pdfFileList');
    list.innerHTML = '';
    pdfFilesToMerge.forEach((file, index) => {
        const li = document.createElement('li');
        li.style.padding = '10px';
        li.style.background = 'var(--bg-alt)';
        li.style.marginBottom = '5px';
        li.style.borderRadius = '5px';
        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        
        li.innerHTML = `
            <span><i class='bx bxs-file-pdf' style='color:red;'></i> ${file.name}</span>
            <i class='bx bx-trash' style='cursor:pointer; color:var(--text-muted);' onclick='removePdf(${index})'></i>
        `;
        list.appendChild(li);
    });
}

function removePdf(index) {
    pdfFilesToMerge.splice(index, 1);
    renderPdfList();
    document.getElementById('btnMergePdf').style.display = pdfFilesToMerge.length > 1 ? 'block' : 'none';
}

async function mergePdfs() {
    if (pdfFilesToMerge.length < 2) return;
    
    const loading = document.getElementById('mergeLoading');
    loading.style.display = 'block';
    
    try {
        const { PDFDocument } = PDFLib;
        const mergedPdf = await PDFDocument.create();
        
        for (const file of pdfFilesToMerge) {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await PDFDocument.load(arrayBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }
        
        const mergedPdfFile = await mergedPdf.save();
        
        // Trigger download
        const blob = new Blob([mergedPdfFile], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Gabungan_Dokumen_Karier.pdf';
        a.click();
        
        showToast("PDF berhasil digabungkan dan diunduh!");
        
    } catch (error) {
        console.error("Error merging PDFs:", error);
        alert("Terjadi kesalahan saat menggabungkan PDF. Pastikan semua file adalah PDF valid.");
    } finally {
        loading.style.display = 'none';
    }
}
