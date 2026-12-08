// Data 29 Gambar Koleksi Gedong Kertya
const galleryData = [
    { 
  id: 1,
  title: "Bagian-bagian Rumah Adat Bali",
  cat: "penyimpanan",
  img: "src/images/gambar_01_bagian_rumah_adat_bali.jpeg",
  desc: "Bagan ini menggambarkan tata letak dan bagian-bagian rumah tradisional Bali yang berlandaskan konsep Asta Kosala Kosali. Setiap bangunan memiliki fungsi tersendiri sesuai dengan kebutuhan dan nilai budaya masyarakat Bali. Beberapa bagian yang terdapat dalam bagan antara lain Angkul-angkul sebagai pintu masuk pekarangan, Aling-aling sebagai pembatas, Pamerajan sebagai tempat persembahyangan keluarga, Bale Daja sebagai bangunan di sisi utara, Bale Dangin untuk kegiatan adat, Bale Dauh sebagai tempat menerima tamu, Paon sebagai dapur, serta Jineng sebagai tempat penyimpanan padi.",
  audio: "src/audio/audio_01_bagian_bagian_rumah_adat_bali.mp3"
},
    { id: 2,
    title: "Peralatan Awal Pembuatan Lontar", 
    cat: "alat", 
    img: "src/images/gambar_02_peralatan_pembuatan_lontar.jpeg", 
    desc: "Peralatan awal pembuatan lontar terdiri atas beberapa alat tradisional, seperti pisau pembersih untuk membersihkan permukaan daun lontar, penggaris kayu untuk mengukur dan merapikan ukuran daun, pensil untuk memberi tanda atau pola tulisan, serta sabit untuk memanen daun kelapa. Setiap alat memiliki fungsi penting dalam mempersiapkan daun lontar sebelum menjadi media penulisan naskah tradisional Bali.",
    audio: "src/audio/audio_02_peralatan_pembuatan_lontar.mp3"
},
    { id: 3, 
    title: "Lontar Ukuran 35cm, 40cm, & 50cm", 
    cat: "lontar", 
    img: "src/images/gambar_03_lontar_berbagai_ukuran.jpeg", 
    desc: "Koleksi daun lontar kosong yang telah melalui proses pengolahan dan siap digunakan sebagai media penulisan naskah. Daun lontar memiliki ukuran yang berbeda, yaitu 35 cm, 40 cm, dan 50 cm, sesuai dengan kebutuhan serta jenis naskah yang akan ditulis.",
    audio: "src/audio/audio_03_lontar_ukuran_35_40_50_cm.mp3"
},
    { id: 4,
    title: "Tabel Aksara Bali", 
    cat: "lontar", 
    img: "src/images/gambar_04_tabel_aksara_bali.jpeg", 
    desc: "Tabel ini berisi pedoman penulisan Aksara Bali yang meliputi Aksara Wianjana, Angka Bali, dan Pengangge Tengenan. Tabel tersebut digunakan sebagai panduan dalam mengenal bentuk, bunyi, serta aturan penulisan Aksara Bali, khususnya dalam proses penulisan naskah lontar.",
    audio: "src/audio/audio_04_tabel_aksara_bali.mp3"
    },
    { id: 5,
    title: "Papan Informasi Pohon Lontar",
    cat: "alat",
    img: "src/images/gambar_05_informasi_pohon_lontar.jpeg",
    desc: "Papan informasi ini menjelaskan tentang pohon lontar (Borassus flabellifer Linn) yang menjadi bahan utama dalam pembuatan naskah lontar. Daunnya diolah melalui beberapa tahapan, mulai dari pemilihan, pembersihan, hingga pengeringan sebelum digunakan sebagai media penulisan aksara Bali.",
    audio: "src/audio/audio_05_informasi_pohon_lontar.mp3"
},
    { id: 6,
    title: "Proses Pembuatan Blanko Lontar",
    cat: "alat",
    img: "src/images/gambar_06_lemari_proses_pembuatan_blanko.jpeg",
    desc: "Gambar disamping menunjukkan alat pres kayu tradisional yang digunakan dalam proses pembuatan blanko lontar. Di dalam lemari display juga terdapat berbagai alat dan bahan pengawet daun lontar.",
    audio: "src/audio/audio_06_lemari_proses_pembuatan_blanko.mp3"
},
    { id: 7,
    title: "Lemari Usada & Kalender Caka Bali",
    cat: "lontar",
    img: "src/images/gambar_07_lemari_usada_kalender_caka.jpeg",
    desc: "Gambar disamping menunjukkan koleksi usada sebagai pengobatan tradisional dan kalender caka sebagai sistem penanggalan masyarakat Bali.",
    audio: "src/audio/audio_07_lemari_usada_kalender_caka.mp3"
},
    { id: 8,
    title: "Lemari Buku Kuno Kolonial",
    cat: "penyimpanan",
    img: "src/images/gambar_08_lemari_buku_kuno.jpeg",
    desc: "Gambar disamping menunjukkan lemari buku kuno yang berisi koleksi buku dan kamus berbahasa Belanda, Kawi, serta Bali sebagai warisan literasi masa kolonial.",
    audio: "src/audio/audio_08_lemari_buku_kuno.mp3"
},
    { id: 9,
    title: "Bahan Rempah Pengawet Lontar",
    cat: "alat",
    img: "src/images/gambar_09_rempah_dan_alat_pres_lontar.jpeg",
    desc: "Gambar di samping menunjukkan berbagai bahan rempah alami, seperti gambir, kemiri, cengkeh, pala, dan kunyit yang digunakan sebagai pengawet lontar.",
    audio: "src/audio/audio_09_rempah_dan_alat_pres_lontar.mp3"
},
    { id: 10,
    title: "Naskah Kakawin & Patung Garuda",
    cat: "lontar",
    img: "src/images/gambar_10_lontar_kakawin_patung_garuda.jpeg",
    desc: "Gambar di samping menunjukkan koleksi naskah Kakawin berbahasa Jawa Kuno dan patung Garuda sebagai simbol warisan budaya Bali.",
    audio: "src/audio/audio_10_lontar_kakawin_patung_garuda.mp3"
},
    { id: 11,
    title: "Prasasti Sejarah Gedong Kertya",
    cat: "penyimpanan",
    img: "src/images/gambar_11_sejarah_singkat_gedong_kertya.jpeg",
    desc: "Gambar di samping menunjukkan prasasti sejarah Gedong Kirtya yang berisi informasi singkat mengenai sejarah pendirian museum pada tahun 1928.",
    audio: "src/audio/audio_11_sejarah_singkat_gedong_kertya.mp3"
},
    { id: 12,
    title: "Tahapan Pemrosesan Blanko Lontar",
    cat: "alat",
    img: "src/images/gambar_12_tahap_proses_pembuatan_blanko.jpeg",
    desc: "Gambar di samping menunjukkan tahapan pemrosesan blanko lontar melalui proses perebusan dan pengeringan daun lontar sebelum digunakan.",
    audio: "src/audio/audio_12_tahap_proses_pembuatan_blanko.mp3"
},
    { id: 13,
    title: "Manuskrip Lontar Birma & India",
    cat: "lontar",
    img: "src/images/gambar_13_lontar_birma_dan_india.jpeg",
    desc: "Gambar disamping menunjukkan alat pres kayu tradisional yang digunakan dalam proses pembuatan blanko lontar. Di dalam lemari display juga terdapat berbagai alat dan bahan pengawet daun lontar.",
    audio: "src/audio/audio_13_lontar_birma_dan_india.mp3"
},
    { id: 14,
    title: "Silsilah Dalem Sidakarya",
    cat: "lontar",
    img: "src/images/gambar_14_silsilah_dalem_sidakarya.jpeg",
    desc: "Koleksi ini menampilkan silsilah keturunan Dalem Sidakarya yang berkaitan dengan sejarah keluarga kerajaan dan tokoh agama di Bali. Melalui koleksi ini, pengunjung dapat mengenal hubungan keturunan serta peran tokoh-tokoh penting dalam kehidupan sejarah dan keagamaan masyarakat Bali.",
    audio: "src/audio/audio_14_silsilah_dalem_sidakarya.mp3"
},
    { id: 15,
    title: "Teks Panduan Pembuatan Blanko",
    cat: "alat",
    img: "src/images/gambar_15_penjelasan_proses_blanko_lontar.jpeg",
    desc: "Koleksi ini berisi teks yang menjelaskan tahapan proses pembuatan blangko lontar sebagai bahan dasar penulisan naskah tradisional. Di dalamnya dijelaskan proses perendaman selama tiga minggu dan pengepresan yang membutuhkan waktu sekitar 6-12 bulan.",
    audio: "src/audio/audio_15_penjelasan_proses_blanko_lontar.mp3"
},
    { id: 16,
    title: "Lontar Puja Pitra Maligia",
    cat: "lontar",
    img: "src/images/gambar_16_lontar_puja_pitra_maligia.jpeg",
    desc: "Koleksi ini merupakan manuskrip lontar yang membahas ritual Puja Pitra Maligia sebagai bentuk penghormatan dan pemujaan kepada leluhur. Naskah ini menjadi salah satu bukti tertulis mengenai tradisi keagamaan dan pelaksanaan upacara adat masyarakat Bali.",
    audio: "src/audio/audio_16_lontar_puja_pitra_maligia.mp3"
},
    { id: 17,
    title: "Lontar Awig-Awig & Uang Kepeng",
    cat: "lontar",
    img: "src/images/gambar_17_lontar_awig_awig_dan_uang_kepeng.jpeg",
    desc: "Koleksi ini memperlihatkan naskah lontar yang berisi aturan hukum adat desa atau awig-awig dalam kehidupan masyarakat Bali. Selain itu, terdapat uang kepeng sebagai salah satu perlengkapan tradisional yang memiliki nilai budaya dan digunakan dalam berbagai kegiatan adat.",
    audio: "src/audio/audio_17_lontar_awig_awig_dan_uang_kepeng.mp3"
},
    { id: 18,
    title: "Rak Keropak Penyimpanan Lontar 1",
    cat: "penyimpanan",
    img: "src/images/gambar_18_rak_keropak_lontar_1.jpeg",
    desc: "Koleksi ini menampilkan rak penyimpanan tradisional yang disebut keropak, yaitu tempat untuk menyimpan naskah-naskah lontar. Keropak digunakan untuk menjaga koleksi manuskrip agar tersusun rapi dan terlindungi sebagai warisan budaya yang bernilai sejarah.",
    audio: "src/audio/audio_18_rak_keropak_lontar_1.mp3"
},
    { id: 19,
    title: "Display Upacara Ngaben",
    cat: "lontar",
    img: "src/images/gambar_19_koleksi_lontar_ngaben.jpeg",
    desc: "Koleksi ini menampilkan naskah lontar yang berkaitan dengan tata cara pelaksanaan upacara Ngaben di Bali. Naskah tersebut memberikan gambaran mengenai tradisi penyucian roh serta rangkaian upacara yang menjadi bagian penting dari kehidupan keagamaan masyarakat Hindu Bali.",
    audio: "src/audio/audio_19_koleksi_lontar_ngaben.mp3"
},
    { id: 20,
    title: "Rak Keropak Penyimpanan Lontar 2",
    cat: "penyimpanan",
    img: "src/images/gambar_20_rak_keropak_lontar_2.jpeg",
    desc: "Koleksi ini memperlihatkan sudut lain dari ruang penyimpanan naskah lontar menggunakan rak keropak kayu. Berbagai kotak keropak disusun secara teratur untuk menyimpan manuskrip kuno agar tetap terjaga dan dapat dipelajari oleh generasi berikutnya.",
    audio: "src/audio/audio_20_rak_keropak_lontar_2.mp3"
},
    { id: 21,
    title: "Lempengan Prasasti Kuno",
    cat: "lontar",
    img: "src/images/gambar_21_lempengan_prasasti_kuno.jpeg",
    desc: "Koleksi ini terdiri atas lempengan prasasti berbahan tembaga atau logam yang memuat tulisan dan ukiran kuno. Prasasti tersebut menjadi peninggalan sejarah yang menyimpan informasi tertulis mengenai kehidupan dan kebudayaan masyarakat pada masa lampau.",
    audio: "src/audio/audio_21_lempengan_prasasti_kuno.mp3"
},
    { id: 22,
    title: "Kotak Penyimpanan Seng Kuno",
    cat: "penyimpanan",
    img: "src/images/gambar_22_kotak_penyimpanan_lontar_seng.jpeg",
    desc: "Kotak ini merupakan wadah pelindung naskah lontar koleksi Usada dan Babad. Terbuat dari bahan seng yang digunakan untuk menyimpan dan menjaga naskah agar tetap terlindungi. Benda ini menjadi salah satu bentuk upaya pelestarian warisan manuskrip tradisional.",
    audio: "src/audio/audio_22_kotak_penyimpanan_lontar_seng.mp3"
},
    { id: 23,
    title: "Ruang Penyimpanan Utama Museum",
    cat: "penyimpanan",
    img: "src/images/gambar_23_ruang_penyimpanan_lontar_gedong_kertya.jpeg",
    desc: "Ruang ini merupakan area utama penyimpanan koleksi Museum Gedong Kirtya. Di dalamnya tersimpan berbagai koleksi bersejarah, khususnya naskah lontar yang menjadi warisan budaya Bali. Ruangan ini berfungsi sebagai tempat penyimpanan sekaligus pelestarian peninggalan sejarah dan sastra tradisional.",
    audio: "src/audio/audio_23_ruang_penyimpanan_lontar_gedong_kertya.mp3"
},
    { id: 24,
    title: "Buku Catatan Arsip Kolonial 1928",
    cat: "penyimpanan",
    img: "src/images/gambar_24_buku_catatan_arsip_kolonial_kuno.jpeg",
    desc: "Buku ini merupakan catatan registrasi dan arsip tulisan tangan yang berasal dari masa pemerintahan Hindia Belanda. Isinya memuat pencatatan administrasi yang menjadi bagian dari dokumentasi pada masa kolonial. Koleksi ini menjadi bukti sejarah mengenai sistem pencatatan dan pengelolaan arsip pada masa tersebut.",
    audio: "src/audio/audio_24_buku_catatan_arsip_kolonial_kuno.mp3"
},
    { id: 25,
    title: "Alat Penulis Lontar & Pengrupak",
    cat: "alat",
    img: "src/images/gambar_25_alat_menulis_lontar_dulang_pengrupak.jpeg",
    desc: "Alat ini merupakan perlengkapan tradisional yang digunakan dalam proses penulisan naskah lontar. Pengrupak berfungsi untuk menggoreskan tulisan pada daun lontar, sedangkan kemiri sangrai digunakan untuk memperjelas tulisan yang telah dibuat. Peralatan ini menjadi bukti keterampilan dan tradisi masyarakat Bali dalam menghasilkan serta melestarikan naskah lontar.",
    audio: "src/audio/audio_25_alat_menulis_lontar_dulang_pengrupak.mp3"
},
    { id: 26,
    title: "Lemari Etalase Pembuatan Lontar",
    cat: "alat",
    img: "src/images/gambar_26_lemari_pameran_proses_lontar.jpeg",
    desc: "Lemari ini digunakan sebagai tempat pameran berbagai tahapan pembuatan blanko daun lontar. Di dalamnya ditampilkan proses pengolahan daun lontar hingga siap digunakan sebagai media penulisan. Koleksi ini memberikan gambaran mengenai teknik tradisional masyarakat Bali dalam membuat bahan naskah lontar.",
    audio: "src/audio/audio_26_lemari_pameran_proses_lontar.mp3"
},
    { id: 27,
    title: "Prasasti Peresmian Gedong Kertya",
    cat: "penyimpanan",
    img: "src/images/gambar_27_prasasti_peresmian_gedong_kertya.jpeg",
    desc: "Prasasti ini merupakan plakat batu yang menandai peresmian Perpustakaan Gedong Kirtya pada 14 September 1928. Prasasti tersebut menjadi bukti sejarah berdirinya lembaga pelestarian naskah dan sastra tradisional Bali. Keberadaannya memiliki nilai historis sebagai pengingat awal berdirinya Gedong Kirtya.",
    audio: "src/audio/audio_27_prasasti_peresmian_gedong_kertya.mp3"
},
    { id: 28,
    title: "Piagam Penghargaan & Lontar Juara",
    cat: "lontar",
    img: "src/images/gambar_28_piagam_penghargaan_dan_lontar_juara.jpeg",
    desc: "SKoleksi ini terdiri atas sertifikat penghargaan pameran museum dan naskah lontar kaligrafi hasil karya pemenang lomba. Piagam tersebut menjadi bukti apresiasi terhadap karya dan kreativitas dalam seni penulisan lontar. Koleksi ini menunjukkan upaya pelestarian sekaligus pengembangan tradisi sastra dan seni budaya Bali.",
    audio: "src/audio/audio_28_piagam_penghargaan_dan_lontar_juara.mp3"
},
    { id: 29,
    title: "Koleksi Ukuran Daun Lontar",
    cat: "lontar",
    img: "src/images/gambar_29_lontar_ukuran_35_40_50_cm.jpeg",
    desc: "Koleksi ini memperlihatkan berbagai bentuk dan ukuran daun lontar yang digunakan sebagai media penulisan naskah tradisional Bali. Perbedaan ukuran daun lontar disesuaikan dengan jenis dan isi naskah yang ditulis. Koleksi ini menunjukkan keragaman bentuk fisik media tulis tradisional dalam perkembangan budaya literasi masyarakat Bali.",
    audio: "src/audio/audio_29_lontar_ukuran_35_40_50_cm.mp3"
}
];

let currentIndex = 0;
let zoomLevel = 1;
const synth = window.speechSynthesis;
let utterance = null;

// Populate Gallery Grid
function renderGallery(filter = 'all') {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? galleryData : galleryData.filter(item => item.cat === filter);
    
    filtered.forEach((item, idx) => {
        const card = document.createElement('div');
        card.className = 'gallery-card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.title}" loading="lazy">
            <div class="info">
                <h4>${item.title}</h4>
            </div>
        `;
        card.onclick = () => openModal(galleryData.indexOf(item));
        grid.appendChild(card);
    });
}

// Filter Function
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderGallery(e.target.dataset.filter);
    });
});

// Modal & Zoom Functions
function openModal(index) {
    currentIndex = index;
    const item = galleryData[currentIndex];
    
    document.getElementById('modalImg').src = item.img;
    document.getElementById('modalTitle').innerText = item.title;
    document.getElementById('modalDesc').innerText = item.desc;

    // Mengatur audio sesuai koleksi yang dibuka
narasiAudio.pause();
narasiAudio.currentTime = 0;
narasiAudio.src = item.audio || "";

    document.getElementById('imageModal').style.display = 'flex';
    resetZoom();
}

function resetZoom() {
    zoomLevel = 1;
    document.getElementById('modalImg').style.transform = `scale(${zoomLevel})`;
}

document.getElementById('zoomInBtn').onclick = () => {
    if (zoomLevel < 3) { zoomLevel += 0.3; document.getElementById('modalImg').style.transform = `scale(${zoomLevel})`; }
};

document.getElementById('zoomOutBtn').onclick = () => {
    if (zoomLevel > 0.8) { zoomLevel -= 0.3; document.getElementById('modalImg').style.transform = `scale(${zoomLevel})`; }
};

document.getElementById('resetZoomBtn').onclick = resetZoom;

// Modal Navigation
document.getElementById('prevBtn').onclick = () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : galleryData.length - 1;
    openModal(currentIndex);
};

document.getElementById('nextBtn').onclick = () => {
    currentIndex = (currentIndex < galleryData.length - 1) ? currentIndex + 1 : 0;
    openModal(currentIndex);
};

document.getElementById('closeModal').onclick = () => {
    document.getElementById('imageModal').style.display = 'none';
    if(synth.speaking) synth.cancel();
};

// Fitur Audio Narasi (Rekaman Asli)
const narasiAudio = new Audio();


// Tombol Play dan Pause (Satu Tombol)
const playAudioBtn = document.getElementById('playAudioBtn');

playAudioBtn.onclick = () => {
    if (narasiAudio.paused) {
        narasiAudio.play();
        playAudioBtn.innerHTML = '❚❚ Jeda Audio';
    } else {
        narasiAudio.pause();
        playAudioBtn.innerHTML = '▶ Putar Audio';
    }
};

// Jika audio selesai, ikon kembali ke Putar
narasiAudio.onended = () => {
    playAudioBtn.innerHTML = '▶ Putar Audio';
};

// Inisialisasi awal
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
});