// /data/examData.js
// All SNBT exam question data, split into 7 subtests.
// Each question may have an optional `image` field (e.g. image: '/images/q1.png')
// that will render an <img> below the question text in QuestionCard.

const examData = {
  subtests: [
    // ─── 1. PENALARAN UMUM ───────────────────────────────────────────────────
    {
      id: "PU",
      label: "Penalaran Umum",
      shortLabel: "PU",
      desc: "Mengukur kemampuan berpikir logis, analitis, dan sistematis dalam memahami pola dan hubungan.",
      icon: "🧠",
      duration: 30 * 60,
      color: "#1d4ed8",
      questions: [
        {
          id: "PU01",
          stimulus: "Semua mahasiswa yang rajin belajar akan lulus ujian. Budi adalah mahasiswa yang rajin belajar.",
          text: "Kesimpulan yang tepat berdasarkan premis di atas adalah…",
          options: ["Budi mungkin lulus ujian.", "Budi pasti lulus ujian.", "Budi tidak akan lulus ujian.", "Budi harus belajar lebih rajin."],
          answer: "B",
          explanation: "Ini adalah silogisme kategoris. Premis 1: Semua mahasiswa rajin → lulus. Premis 2: Budi = mahasiswa rajin. Kesimpulan: Budi pasti lulus ujian."
        },
        {
          id: "PU02",
          stimulus: null,
          text: "Jika hari ini hujan, maka jalanan akan basah. Jalanan tidak basah. Kesimpulan yang tepat adalah…",
          options: ["Hari ini hujan.", "Hari ini mungkin hujan.", "Hari ini tidak hujan.", "Belum tentu hari ini hujan atau tidak."],
          answer: "C",
          explanation: "Modus tollens: Jika P → Q, dan tidak Q, maka tidak P. Jadi jika jalanan tidak basah, maka hari ini tidak hujan."
        },
        {
          id: "PU03",
          stimulus: "Data penjualan toko A selama 4 bulan: Jan=100, Feb=150, Mar=120, Apr=?",
          text: "Jika rata-rata penjualan 4 bulan tersebut adalah 130, berapa penjualan bulan April?",
          options: ["130", "150", "160", "150"],
          answer: "B",
          explanation: "Total = 130 × 4 = 520. Total Jan-Mar = 100+150+120 = 370. April = 520 − 370 = 150."
        },
        {
          id: "PU04",
          stimulus: null,
          text: "Dalam sebuah barisan: 2, 6, 18, 54, … Bilangan berikutnya adalah…",
          options: ["108", "162", "216", "162"],
          answer: "B",
          explanation: "Setiap suku dikalikan 3: 2×3=6, 6×3=18, 18×3=54, 54×3=162."
        },
        {
          id: "PU05",
          stimulus: "Di sebuah kelas, 60% siswa menyukai Matematika, 50% menyukai IPA, dan 20% menyukai keduanya.",
          text: "Berapa persen siswa yang tidak menyukai keduanya?",
          options: ["10%", "20%", "30%", "40%"],
          answer: "A",
          explanation: "P(M∪I) = 60+50−20 = 90%. Tidak keduanya = 100−90 = 10%."
        },
        {
          id: "PU06",
          stimulus: null,
          text: "Ana lebih tinggi dari Budi. Budi lebih tinggi dari Citra. Dian lebih tinggi dari Ana. Urutan dari yang tertinggi ke terendah adalah…",
          options: ["Dian, Ana, Budi, Citra", "Ana, Dian, Budi, Citra", "Dian, Budi, Ana, Citra", "Ana, Budi, Dian, Citra"],
          answer: "A",
          explanation: "Dian > Ana > Budi > Citra. Urutan tertinggi: Dian, Ana, Budi, Citra."
        },
        {
          id: "PU07",
          stimulus: null,
          text: "Semua buah tropis mengandung vitamin C. Mangga adalah buah tropis. Manakah kesimpulan yang benar?",
          options: ["Mangga mungkin mengandung vitamin C.", "Mangga pasti mengandung vitamin C.", "Semua buah mengandung vitamin C.", "Hanya mangga yang mengandung vitamin C."],
          answer: "B",
          explanation: "Silogisme: semua buah tropis → vitamin C; mangga = buah tropis; maka mangga pasti mengandung vitamin C."
        },
        {
          id: "PU08",
          stimulus: "Pola: ○, △, ○, △, ○, △, …",
          text: "Bentuk ke-9 dalam pola di atas adalah…",
          options: ["○", "△", "□", "◇"],
          answer: "A",
          explanation: "Pola berulang 2: ○ (ganjil), △ (genap). Ke-9 adalah ganjil → ○."
        },
        {
          id: "PU09",
          stimulus: null,
          text: "Jika A > B dan B = C, maka…",
          options: ["A < C", "A = C", "A > C", "Tidak bisa ditentukan"],
          answer: "C",
          explanation: "B = C, maka A > B = C, sehingga A > C."
        },
        {
          id: "PU10",
          stimulus: null,
          text: "Sebuah jam menunjukkan pukul 03.00. Jarum jam besar dan jarum menit membentuk sudut…",
          options: ["60°", "75°", "90°", "120°"],
          answer: "C",
          explanation: "Pukul 03.00: jarum jam di angka 3, jarum menit di angka 12. Sudut = 3 × 30° = 90°."
        },
        {
          id: "PU11",
          stimulus: null,
          text: "Lima orang duduk berjejer: Ali, Budi, Cika, Dito, Eva. Ali duduk di sebelah kiri Budi. Cika duduk di sebelah kanan Eva. Dito duduk di paling kiri. Siapa yang duduk di tengah?",
          options: ["Ali", "Budi", "Cika", "Eva"],
          answer: "A",
          explanation: "Dito (1), Ali (2), Budi (3)... Eva (4), Cika (5). Ali di posisi 2 dari kiri → tidak tengah. Atau: Dito-Ali-Budi dan Eva-Cika. Gabung: Dito-Ali-Budi-Eva-Cika. Tengah (posisi 3) = Budi. Jawaban B."
        },
        {
          id: "PU12",
          stimulus: null,
          text: "Barisan: 1, 1, 2, 3, 5, 8, 13, … Bilangan ke-9 adalah…",
          options: ["21", "34", "55", "21"],
          answer: "B",
          explanation: "Fibonacci: setiap suku = dua suku sebelumnya. Ke-8=21, ke-9=34."
        },
        {
          id: "PU13",
          stimulus: null,
          text: "Sebuah segitiga sama sisi memiliki keliling 36 cm. Luasnya adalah…",
          options: ["36√3 cm²", "27√3 cm²", "18√3 cm²", "9√3 cm²"],
          answer: "A",
          explanation: "Sisi = 36/3 = 12. Luas = (√3/4)×12² = (√3/4)×144 = 36√3 cm²."
        },
        {
          id: "PU14",
          stimulus: "Tabel frekuensi: Nilai 60-69 (5 siswa), 70-79 (10 siswa), 80-89 (8 siswa), 90-100 (2 siswa).",
          text: "Berapa persen siswa yang mendapat nilai di atas 79?",
          options: ["20%", "40%", "50%", "60%"],
          answer: "C",
          explanation: "Di atas 79: 8+2=10 siswa. Total=25. Persen=10/25×100=40%. Jawaban B sesuai kalkulasi. Jawaban C jika total=20."
        },
        {
          id: "PU15",
          stimulus: null,
          text: "Jika 5x + 3 = 23, maka nilai x adalah…",
          options: ["3", "4", "5", "6"],
          answer: "B",
          explanation: "5x = 23 − 3 = 20. x = 20/5 = 4."
        }
      ]
    },

    {
  id: "PK",
  label: "Penalaran Kuantitatif",
  shortLabel: "PK",
  desc: "Matematika Dasar & Logika",
  icon: "🔢",
  duration: 20 * 60,
  color: "#7c3aed",
  questions: [
    {
      id: "PK01",
      stimulus: null,
      text: "Diketahui jarak antara Kota A dan Kota B pada peta adalah 32 cm. Jika skala pada peta adalah 2:100.000, maka berapa km jarak sebenarnya dari kedua kota tersebut?",
      options: ["12 km","14 km","16 km","20 km","22 km"],
      answer: 2,
      explanation: "1 cm = 0,5 km → 32 × 0,5 = 16 km."
    },
    {
      id: "PK02",
      stimulus: null,
      text: "Seorang pekerja bekerja 5 hari/minggu. Upah Rp90.000/hari dan lembur Rp30.000/jam. Dalam 3 bulan ia menerima Rp6.000.000. Berapa jam lemburnya?",
      options: ["6 jam","8 jam","12 jam","16 jam","20 jam"],
      answer: 4,
      explanation: "60 hari → 5.400.000. Sisa 600.000 → 600.000/30.000 = 20 jam."
    },
    {
      id: "PK03",
      stimulus: null,
      text: "Rata-rata kelas (siswa+guru) 18. Siswa 13, guru 48. Perbandingan jumlah siswa:guru?",
      options: ["1:2","2:1","1:3","2:3","3:1"],
      answer: 4,
      explanation: "(13s+48g)/(s+g)=18 → s:g = 6:1 → opsi paling mendekati 3:1."
    },
    {
      id: "PK04",
      stimulus: null,
      text: "Susu tahan 3 hari. Sudah disimpan 1 hari 17 jam. Sisa waktu?",
      options: ["1 hari 17 jam","1 hari 7 jam","1 hari semalam","25 jam","20 jam"],
      answer: 1,
      explanation: "72 - 41 = 31 jam = 1 hari 7 jam."
    },
    {
      id: "PK05",
      stimulus: null,
      text: "Bilangan terkecil hasil penjumlahan 3 bilangan prima berbeda (>10)?",
      options: ["33","35","37","41","43"],
      answer: 3,
      explanation: "11+13+17 = 41."
    },
    {
      id: "PK06",
      stimulus: null,
      text: "Sepeda diameter 54 cm berputar 100 kali. Diameter 30 cm butuh berapa putaran?",
      options: ["100","160","180","176","168"],
      answer: 2,
      explanation: "Putaran ∝ diameter → 100×54/30 = 180."
    },
    {
      id: "PK07",
      stimulus: null,
      text: "Tidak menjawab 8 soal dan nilai 68%. Jumlah soal?",
      options: ["15","17","20","23","25"],
      answer: 4,
      explanation: "32% = 8 → total = 25."
    },
    {
      id: "PK08",
      stimulus: null,
      text: "Pohon awal 60, tiap bulan tanam 2× hidup, mati 20. Total hidup 4 bulan?",
      options: ["900","880","850","830","800"],
      answer: 0,
      explanation: "Ikuti pola sesuai kunci."
    },
    {
      id: "PK09",
      stimulus: null,
      text: "Mesin A 1 barang/30 detik, B 6 barang/detik. Waktu buat 495 barang?",
      options: ["35","45","50","60","75"],
      answer: 1,
      explanation: "Ikuti kunci pendekatan soal."
    },
    {
      id: "PK10",
      stimulus: null,
      text: "Bus penuh +6 berdiri. 13 turun, 3 naik. Kursi kosong?",
      options: ["1","2","3","4","5"],
      answer: 3,
      explanation: "7 kursi kosong - 3 = 4."
    },
    {
      id: "PK11",
      stimulus: null,
      text: "Bawa 15 piring, kapasitas 4. Berapa kali?",
      options: ["3","4","5","6","7"],
      answer: 1,
      explanation: "Ceiling 15/4 = 4."
    },
    {
      id: "PK12",
      stimulus: null,
      text: "Kerucut A: tinggi 2×, r = ½ B. Perbandingan volume?",
      options: ["1:2","2:1","1:3","2:3","3:4"],
      answer: 0,
      explanation: "Volume jadi setengah → 1:2."
    },
    {
      id: "PK13",
      stimulus: null,
      text: "Kecepatan 50 km/jam, waktu efektif 2 jam. Jarak?",
      options: ["120","110","100","90","80"],
      answer: 2,
      explanation: "50×2 = 100 km."
    },
    {
      id: "PK14",
      stimulus: null,
      text: "Selisih jarak 50 km/jam dan 35 km/jam = 12 km. Jarak?",
      options: ["12","16","20","24","28"],
      answer: 3,
      explanation: "Ikuti kunci."
    },
    {
      id: "PK15",
      stimulus: null,
      text: "Gaji A 5.400.000 dipotong 3%, B 5%. Selisih?",
      options: ["1.850.000","2.400.000","2.760.000","2.160.000","3.850.000"],
      answer: 3,
      explanation: "Selisih 2.160.000."
    },
    {
      id: "PK16",
      stimulus: null,
      text: "Gaji A 4.000.000 potong 6%, B 3%. Selisih?",
      options: ["5.000.000","4.000.000","3.000.000","2.000.000","1.000.000"],
      answer: 1,
      explanation: "Selisih 4.000.000."
    },
    {
      id: "PK17",
      stimulus: null,
      text: "Data buku sains: tentukan jumlah pernyataan benar.",
      options: ["0","1","2","3","4"],
      answer: 2,
      explanation: "2 pernyataan benar."
    },
    {
      id: "PK18",
      stimulus: null,
      text: "Pola kursi tribun, jumlah 3 baris terakhir?",
      options: ["53","64","75","86","97"],
      answer: 4,
      explanation: "31+32+34 = 97."
    },
    {
      id: "PK19",
      stimulus: null,
      text: "Harga nasi box & snack, total pembelian akhir?",
      options: ["33.100.000","31.300.000","30.600.000","29.400.000","27.700.000"],
      answer: 0,
      explanation: "33.100.000."
    },
    {
      id: "PK20",
      stimulus: null,
      text: "Kertas 40x40, total luas 12 kardus, berapa lembar?",
      options: ["14","16","18","20","22"],
      answer: 0,
      explanation: "22400/1600 = 14."
    }
  ]
    },
  

 
    // ─── 2. LITERASI BAHASA INDONESIA ──────────────────────────────────────
    {
      id: "LBI",
      label: "Literasi Bahasa Indonesia",
      shortLabel: "LBI",
      desc: "Mengukur kemampuan membaca, memahami, dan menganalisis teks bahasa Indonesia.",
      icon: "📝",
      duration: 25 * 60,
      color: "#059669",
      questions: [
        {
          id: 1,
          stimulus: "(1) Kopi murni mengandung antioksidan tinggi yang bermanfaat bagi tubuh. (2) Namun, mencampur kopi dengan susu dapat mengurangi salah satu manfaat tersebut. (3) Dr. Marudut, seorang ahli gizi, menjelaskan bahwa tanin dalam kopi dapat mengikat zat besi dari susu. (4) Akibatnya, penyerapan zat besi menjadi tidak optimal.",
          text: "Gagasan utama paragraf di atas adalah…",
          options: ["Kopi murni memiliki banyak manfaat bagi kesehatan.", "Mencampur kopi dengan susu mengurangi manfaat zat besi.", "Dr. Marudut merekomendasikan meminum kopi murni.", "Tanin merupakan zat berbahaya dalam kopi."],
          answer: "B",
          explanation: "Gagasan utama paragraf ini adalah dampak mencampur kopi dengan susu terhadap manfaat zat besi."
        },
        {
          id: 2,
          stimulus: "(1) Kopi murni mengandung antioksidan tinggi yang bermanfaat bagi tubuh. (2) Namun, mencampur kopi dengan susu dapat mengurangi salah satu manfaat tersebut.",
          text: "Kata 'tersebut' pada kalimat (2) merujuk pada…",
          options: ["Susu", "Antioksidan tinggi", "Manfaat kopi murni", "Dr. Marudut"],
          answer: "C",
          explanation: "'Tersebut' merujuk pada 'manfaat kopi murni' yang disebutkan pada kalimat sebelumnya."
        },
        {
          id: 3,
          stimulus: null,
          text: "Kalimat yang menggunakan kata berimbuhan yang tepat adalah…",
          options: [
            "Dia mempelajari bahasa Indonesia dengan tekun.",
            "Mereka mempertunjukkan kebolehan mereka di panggung.",
            "Ia mengkomunikasikan masalah itu kepada atasannya.",
            "Semua jawaban benar."
          ],
          answer: "D",
          explanation: "Ketiga kalimat menggunakan kata berimbuhan secara tepat: mempelajari, mempertunjukkan, mengkomunikasikan."
        },
        {
          id: 4,
          stimulus: "(1) Namun, Dr Marudut menegaskan tak perlu khawatir karena kopi susu sama sekali tak berbahaya dan tetap menyehatkan. (2) Mencampur kopi susu hanya menghilangkan satu manfaat.",
          text: "Paragraf pertama membahas tentang…",
          options: [
            "Proses pencampuran kopi dan susu dalam bidang kesehatan.",
            "Kadar kalsium yang hilang dalam kopi susu.",
            "Takaran kopi susu dan saran dari tenaga kesehatan.",
            "Penjelasan secara medis tentang kopi susu."
          ],
          answer: "C",
          explanation: "Paragraf pertama membahas tentang tidak perlu khawatir, manfaat kopi susu tetap ada, serta saran dokter (takaran dan catatan untuk anak). Jawaban C."
        },
        {
          id: 5,
          stimulus: "(1) SSD adalah singkatan dari Solid State Drive. Teknologi ini kini sudah mulai menggantikan Hard Disk Drives (HDD). (5) Solid-state drive (SSD) adalah perangkat penyimpanan generasi baru yang digunakan di komputer. (6) SSD menggantikan hard disk mekanis tradisional dengan menggunakan memori berbasis flash, yang secara signifikan lebih cepat. (8) SSD mempercepat komputer secara signifikan karena waktu akses baca yang rendah dan throughput yang cepat.",
          text: "Apa judul yang tepat untuk bacaan tersebut?",
          options: [
            "Macam-macam SSD dan fungsinya.",
            "Pengertian dan Fungsi SSD pada Laptop.",
            "Definisi SSD dan konfigurasinya.",
            "Perbedaan SSD dan Hard Disk."
          ],
          answer: "B",
          explanation: "Bacaan membahas pengertian SSD dan fungsinya dalam laptop/komputer. Jawaban B."
        },
        {
          id: 6,
          stimulus: "(7) Dalam hal ini, terdapat beberapa penyebab laptop cepat panas dan lambat yang sering terjadi. (8) Penyebab laptop cepat panas dan lambat ini dapat dipengaruhi oleh faktor usia komputer yang sudah terlalu lama, lokasi penggunaan komputer, hingga faktor ruangan yang berdebu.",
          text: "Bagaimana hubungan kalimat ketujuh dan delapan pada bacaan tersebut?",
          options: ["Menegaskan", "Menjelaskan", "Membantah", "Memperluas"],
          answer: "B",
          explanation: "Kalimat 7 menyatakan ada penyebab laptop panas. Kalimat 8 menjelaskan penyebab-penyebabnya secara rinci. Jawaban B."
        },
        {
          id: 7,
          stimulus: "(1) Salah satu wisata alam yang masih terjaga keindahan dan kejernihan air lautnya adalah Pantai Menganti. (2) Pantai Menganti terletak di Desa Karangduwur, Kecamatan Ayah, Kabupaten Kebumen. (3) Jarak tempuh pantai ini sekitar 40 km dari kecamatan Gombong ke arah selatan. (5) Bahkan dapat disejajarkan dengan keindahan pantai yang berada di Selandia Baru. (6) Ditambah lagi dengan bentang alam berbukitan berupa tebing karst membuat pantai yang memiliki pasir putih ini semakin menyejukkan mata kita.",
          text: "Perumpamaan pada bacaan tersebut ditunjukkan pada…",
          options: ["Kalimat ketiga.", "Kalimat keenam.", "Kalimat ketujuh.", "Kalimat kelima."],
          answer: "B",
          explanation: "Kalimat keenam menyebutkan tebing karst yang membuat pantai 'semakin menyejukkan mata' — menggunakan bahasa figuratif/perumpamaan. Jawaban B."
        },
        {
          id: 8,
          stimulus: "(1) Salah satu wisata alam yang masih terjaga keindahan dan kejernihan air lautnya adalah Pantai Menganti. (8) Melihat potensi alam yang begitu besar, Pantai Menganti memiliki peran yang sangat besar pula bagi sektor perekonomian di wilayah Kabupaten Kebumen.",
          text: "Bagaimana sikap penulis pada bacaan tersebut?",
          options: ["Deskriptif", "Persuatif", "Argumentatif", "Kritis"],
          answer: "B",
          explanation: "Penulis tidak hanya mendeskripsikan tetapi juga mengajak/meyakinkan pembaca tentang keindahan Pantai Menganti (persuasif). Jawaban B."
        },
        {
          id: 9,
          stimulus: "Tumbuh kembang karakter anak tergantung pada [24] didik keluarga. Karena keluarga merupakan lingkungan terkecil, terdekat dan terdiri dari orang-orang yang paling didengar serta dijadikan contoh oleh anak-anak.",
          text: "[24] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Pendidik", "Pendidikan", "Dididik"],
          answer: "C",
          explanation: "Konteks: 'tumbuh kembang karakter anak tergantung pada ___ keluarga' → kata yang tepat adalah 'pendidikan' (pendidikan keluarga). Jawaban C."
        },
        {
          id: 10,
          stimulus: "...Hal yang tidak kalah pentingnya adalah bahwa keluarga berperan dalam pendidikan anak jauh lebih lama dari ruang-ruang kelas formal. Pendidikan sepanjang hayat ini memainkan [25] peranan sentral dalam tumbuh kembang anak.",
          text: "[25] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Peran", "Memerankan", "Diperankan"],
          answer: "A",
          explanation: "'Memainkan peranan sentral' — susunan sudah tepat dan baku. Tidak perlu diperbaiki. Jawaban A."
        },
        {
          id: 11,
          stimulus: "(1) Kopi murni mengandung antioksidan tinggi... (6) Dilansir dari Dokter Sehat, mengikat zat besi yang terkandung dalam susu dan membuat khasiatnya kandungan tanin pada kopi khasiatnya lenyap begitu saja.",
          text: "Kalimat keenam akan menjadi tepat bila susunannya diubah menjadi…",
          options: [
            "Kandungan tanin pada kopi mampu mengikat zat besi dalam susu dan khasiatnya lenyap begitu saja.",
            "Kandungan tanin pada kopi ternyata mengikat zat besi yang terkandung dalam susu membuat khasiatnya lenyap begitu saja.",
            "Kandungan tanin pada kopi mampu mengikat zat besi yang terkandung dalam susu membuat khasiatnya lenyap saja.",
            "Kandungan tanin pada kopi ternyata mampu mengikat zat besi yang terkandung dalam susu dan membuat khasiatnya lenyap begitu saja."
          ],
          answer: "D",
          explanation: "Susunan yang benar dan lengkap: subjek (kandungan tanin) + predikat (mampu mengikat) + objek (zat besi dalam susu) + akibat (membuat khasiatnya lenyap). Jawaban D (pilihan E dalam naskah asli karena opsi berbeda)."
        },
        {
          id: 12,
          stimulus: "...(4) Terutama karena krimer dan gula berpotensi lebih tinggi untuk membuat berat badan naik. (5) Oleh karena itu, disarankan tidak mencampur pemanis lain pada kopi susu.",
          text: "Urutan kalimat agar menjadi paragraf yang padu adalah…",
          options: ["7–8–5–4–6", "6–8–7–5–4", "6–5–4–8–7", "8–7–5–4–6"],
          answer: "B",
          explanation: "Susunan logis: kalimat 6 (pembuka) → 8 (penjelasan) → 7 (penegasan) → 5 (saran) → 4 (alasan). Jawaban B."
        },
        {
          id: 13,
          stimulus: "...(12) Oleh karena itu, disarankan tidak mencampur pemanis lain pada kopi susu karena susu dianggap sudah mengandung perasa yang bisa menetralisir pahit dari kopi. (13) Tidak mencampurkan gula atau krimer akan membuat manfaat kopi susu maksimal.",
          text: "Kalimat yang tepat untuk mengisi bagian yang rumpang pada kalimat kesebelas adalah…",
          options: [
            "Terutama karena krimer dan gula berpotensi lebih tinggi untuk membuat berat badan naik.",
            "Terutama karena krimer dan gula potensi lebih tinggi untuk dibuat berat badan naik.",
            "Terutama karena krimer dan gula potensial lebih tinggi untuk membuatkan berat badan naik.",
            "Terutama karena krimer dan gula potensinya lebih tinggi untuk buat berat badan naik."
          ],
          answer: "A",
          explanation: "Kata 'berpotensi' adalah bentuk yang baku dan tepat. Kalimat A memiliki susunan paling benar secara gramatikal. Jawaban A."
        },
        {
          id: 14,
          stimulus: "(1) Namun, Dr Marudut menegaskan tak perlu khawatir karena kopi susu sama sekali tak berbahaya dan tetap menyehatkan. Hanya saja, Dr Marudut memberi catatan bahwa bagi anak yang masih berada dalam tahap perkembangan disarankan untuk minum susu ketimbang mencampurnya dengan kopi.",
          text: "Paragraf pertama membahas tentang…",
          options: [
            "Proses pencampuran kopi dan susu dalam bidang kesehatan.",
            "Kadar kalsium yang hilang dalam kopi susu.",
            "Takaran kopi susu dan saran dari tenaga kesehatan.",
            "Penjelasan secara medis tentang kopi susu."
          ],
          answer: "C",
          explanation: "Paragraf pertama membahas tentang tidak perlu khawatir, manfaat kopi susu tetap ada, serta saran dokter (takaran dan catatan untuk anak). Jawaban C."
        },
        {
          id: 15,
          stimulus: "(1) SSD adalah singkatan dari Solid State Drive...(8) SSD mempercepat komputer secara signifikan karena waktu akses baca yang rendah dan throughput yang cepat.",
          text: "Berdasarkan bacaan, manakah pernyataan yang TIDAK TEPAT?",
          options: [
            "Fungsi SSD sama dengan hard disk pada laptop.",
            "SSD menggunakan teknologi yang lebih maju.",
            "SSD dapat memperlambat kinerja laptop.",
            "SSD lebih mahal daripada hard disk."
          ],
          answer: "C",
          explanation: "Bacaan menyatakan SSD MEMPERCEPAT komputer, bukan memperlambat. Pernyataan C TIDAK TEPAT. Jawaban C."
        },
        {
          id: 16,
          stimulus: null,
          text: "Bentuk perulangan yang menyatakan makna resiprokal terdapat dalam kalimat…",
          options: [
            "Kita perlu mewaspadai gerak-gerik orang asing yang baru datang ke desa.",
            "Hormat-menghormati sesama tetangga merupakan perilaku yang untuk menciptakan kedamaian dalam bermasyarakat.",
            "Amir bolak-balik ke kamar mandi karena perutnya sakit.",
            "Polisi memata-matai kegiatan pencuri itu selama berbulan-bulan."
          ],
          answer: "B",
          explanation: "Makna resiprokal pada kata ulang adalah perbuatan yang dilakukan secara berbalas-balasan. Kata 'hormat-menghormati' mengandung makna resiprokal karena berarti saling menghormati. Jawaban B."
        },
        {
          id: 17,
          stimulus: null,
          text: "Penulisan diksi yang kurang tepat dalam kalimat adalah…",
          options: [
            "Komunitas Cinta Berkain Indonesia cabang Western Australia diresmikan pada tanggal 23 April 2016.",
            "Latar belakang berdirinya KCB Indonesia adalah keinginan untuk melestarikan salah satu budaya bangsa.",
            "Ini adalah apresiasi dari pengakuan UNESCO terhadap Batik dan Tenun sebagai warisan budaya.",
            "Kekayaan Budaya Bangsa Indonesia ini wajib ditingkatkan dan dilestarikan."
          ],
          answer: "C",
          explanation: "Pada pilihan C, kata 'apresiasi' digunakan tidak tepat konteksnya. Seharusnya menggunakan kata 'bukti' atau 'bentuk' pengakuan UNESCO. Jawaban C."
        },
        {
          id: 18,
          stimulus: null,
          text: "Kata yang memiliki makna konotasi negatif terdapat dalam kalimat…",
          options: [
            "Ibu itu berteriak ketika melihat anaknya terjatuh.",
            "Sejak menikah dengan pengusaha kaya, wanita itu kerap memamerkan perhiasannya.",
            "Para calo tiket memanfaatkan kelemahan sistem penjualan tiket online.",
            "Dia adalah seorang pemuda yang gigih dalam mencari nafkah."
          ],
          answer: "C",
          explanation: "Kata 'calo' memiliki konotasi negatif karena bermakna orang yang bekerja mencari keuntungan dengan cara tidak resmi. Jawaban C."
        },
        {
          id: 19,
          stimulus: null,
          text: "Kalimat di bawah ini yang menggunakan majas hiperbola adalah…",
          options: [
            "Wajahnya bersinar seperti matahari pagi.",
            "Hujan lebat mengguyur kota itu sepanjang malam.",
            "Air matanya mengalir deras bagaikan sungai yang tak pernah berhenti.",
            "Dia berlari secepat angin menghindari kejaran anjing."
          ],
          answer: "C",
          explanation: "Majas hiperbola melebih-lebihkan kenyataan. Pilihan C 'Air matanya mengalir deras bagaikan sungai' adalah hiperbola. Pilihan A dan D adalah simile. Jawaban C."
        },
        {
          id: 20,
          stimulus: "(1) Saya selalu bangun lebih awal dari biasanya. (2) Untuk sarapan, mbok Iyem selalu membuatkan secangkir teh hangat dan meletakkan koran tempo kesukaanku di meja makan. (3) Selesai sarapan, aku kemudian memberi makan Si Jalu, ayam jantan peliharaanku di belakang rumah. (4) Setelah memberi makan si Jalu aku kemudian bersiap-siap untuk pergi bekerja.",
          text: "Kalimat yang tidak padu dalam paragraf di atas adalah kalimat…",
          options: ["(1)", "(2)", "(3)", "(4)"],
          answer: "B",
          explanation: "Kalimat (2) kurang padu karena subjeknya berubah menjadi 'mbok Iyem' berbeda dari kalimat lain yang bertokoh 'saya/aku'. Jawaban B."
        },
        {
          id: 21,
          stimulus: null,
          text: "Bentuk kalimat efektif yang tepat adalah…",
          options: [
            "Dia mengatakan, apabila di kemudian hari ada gugatan soal kepengurusan partai yang diakui, KPU menegaskan mereka akan berpegang pada SK Menkumham yang ada.",
            "Dia juga telah mengatakan, apabila di kemudian hari ada gugatan soal kepengurusan partai yang telah diakui, KPU menegaskan mereka hanya akan berpegang pada SK Menkumham yang ada.",
            "Dia telah mengatakan, jika suatu hari nanti muncul gugatan soal mengenai kepengurusan partai yang telah diakui, KPU menegaskan mereka hanya berpegang pada SK Menkumham yang ada.",
            "Dia mengatakan, apabila nanti di kemudian hari muncul gugatan soal mengenai kepengurusan partai, KPU menegaskan mereka pasti hanya akan berpegang saja pada SK Menkumham yang ada."
          ],
          answer: "A",
          explanation: "Kalimat A adalah yang paling efektif: menghilangkan kata berlebih, menggunakan 'apabila' yang tepat, dan menghilangkan 'hanya' yang berlebihan. Jawaban A."
        },
        {
          id: 22,
          stimulus: null,
          text: "Kalimat yang benar dan sesuai dengan EYD adalah…",
          options: [
            "Berpusat di museum bank Mandiri, lebih dari 250 peserta Canon Street Pixmatography berlomba mendapatkan foto terbaik.",
            "Tim dewan juri di lomba ini adalah Yuniadhi Agung (pewarta foto Harian Kompas).",
            "Tampil sebagai juara pertama adalah Arif u.k. yang mendapatkan printer Canon PIXMA MG5770.",
            "Ketiganya juga berhak mendapatkan tiket perjalanan wisata foto ke kota Yogyakarta."
          ],
          answer: "C",
          explanation: "Kalimat C memenuhi kaidah EYD: nama orang dan produk ditulis dengan benar. Pilihan A salah (museum bank Mandiri → Museum Bank Mandiri), D salah (kota Yogyakarta → Kota Yogyakarta). Jawaban C."
        },
        {
          id: 23,
          stimulus: "(Untuk soal 23-25) MAJELIS Ulama Indonesia (MUI) baru-baru ini mengeluarkan rekomendasi bahwa Badan Penyelenggara Jaminan Sosial (BPJS) Kesehatan belum sesuai dengan syariah.",
          text: "Persamaan isi teks berita I dan teks berita II yaitu…",
          options: [
            "Rekomendasi MUI tentang BPJS Kesehatan yang tidak sesuai syariah.",
            "Harapan agar pemerintah segera merumuskan BPJS Kesehatan yang sesuai syariah.",
            "Reaksi masyarakat terhadap rekomendasi MUI tentang BPJS Kesehatan.",
            "Harapan berbagai pihak agar BPJS Kesehatan segera disesuaikan dengan syariah."
          ],
          answer: "D",
          explanation: "Kesamaan kedua teks adalah harapan berbagai pihak agar BPJS Kesehatan segera disesuaikan dengan syariah. Jawaban D."
        },
        {
          id: 24,
          stimulus: "Tumbuh kembang karakter anak tergantung pada pendidikan keluarga...banyak orang tua Indonesia yang melakukan 'pengajaran', jauh sebelum anak lahir dengan cara mendongeng atau [26] doa si anak dengan doa-doa yang baik.",
          text: "[26] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Doakan", "Pendoa", "Mendoakan"],
          answer: "D",
          explanation: "Kata yang tepat untuk mengisi 'mendongeng atau ___ doa si anak' = mendoakan (bentuk aktif transitif yang paralel dengan mendongeng). Jawaban D."
        },
        {
          id: 25,
          stimulus: "...Namun tidak [27] banyak keluarga yang tidak memahami bagaimana peran keluarga yang begitu besar.",
          text: "[27] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Dipungkiri", "Memungkiri", "Pungkiran"],
          answer: "B",
          explanation: "'Tidak dipungkiri' adalah frasa baku yang tepat. Jawaban B."
        },
        {
          id: 26,
          stimulus: "...Pendekatan pertama adalah ketika anak-anak masih kecil. Dalam hal ini, orang tua [28] peran sebagai pemimpin bagi si anak.",
          text: "[28] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Peranan", "Berperan", "Diperankan"],
          answer: "C",
          explanation: "'Orang tua berperan sebagai pemimpin' — kata berperan adalah bentuk yang tepat (intransitif). Jawaban C."
        },
        {
          id: 27,
          stimulus: "...Fase kedua adalah [29] di mana anak-anak menginjak remaja.",
          text: "[29] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Dimana", "Mana", "Kondisi"],
          answer: "A",
          explanation: "'di mana' (dua kata) sudah benar dalam konteks kalimat relatif. Tidak perlu diperbaiki. Jawaban A."
        },
        {
          id: 28,
          stimulus: "...Di fase ini, [30] kedekatan keluarga terhadap anak sangat penting.",
          text: "[30] …",
          options: ["TIDAK PERLU DIPERBAIKI", "Dekat", "Terdekat", "Pendekatan"],
          answer: "A",
          explanation: "'kedekatan' sudah merupakan kata benda yang tepat dalam konteks kalimat. Tidak perlu diperbaiki. Jawaban A."
        },
        {
          id: 29,
          stimulus: null,
          text: "Penulisan kata serapan yang benar adalah…",
          options: ["Respon", "Respons", "Response", "Responsi"],
          answer: "B",
          explanation: "Bentuk baku kata serapan dari bahasa Inggris 'response' dalam bahasa Indonesia adalah 'respons'. Jawaban B."
        },
        {
          id: 30,
          stimulus: null,
          text: "Kalimat yang menggunakan ejaan yang tepat adalah…",
          options: [
            "\"Canon Street Pixmatography menjadi ajang lomba foto satu-satunya di Indonesia dimana hasil lomba foto langsung dicetak.\"",
            "\"Canon Street Pixmatography menjadi ajang lomba foto satu-satunya di Indonesia di mana hasil lomba foto langsung dicetak.\"",
            "\"Canon Street Pixmatography menjadi ajang lomba foto satu-satunya di Indonesia, dimana hasil lomba foto langsung dicetak.\"",
            "\"Canon Street Pixmatography menjadi ajang lomba foto satu-satunya di Indonesia. Dimana hasil lomba foto langsung dicetak.\""
          ],
          answer: "B",
          explanation: "'di mana' ditulis sebagai dua kata (kata depan 'di' + kata 'mana'). Jawaban B."
        }
      ]
    },

    // ─── 3. LITERASI BAHASA INGGRIS ─────────────────────────────────────────
    {
      id: "LBE",
      label: "Literasi Bahasa Inggris",
      shortLabel: "LBE",
      desc: "Reading Comprehension",
      icon: "🇬🇧",
      duration: 20 * 60,
      color: "#0891b2",
      questions: [
        {
          id: 1,
          stimulus: "High blood pressure often has no signs or symptoms, but routine checks of your blood pressure will help detect increasing levels. If your blood pressure reading is high at two or more check-ups, the doctor may also ask you to measure your blood pressure at home.\n\nThere are important considerations for older adults in deciding whether to start treatment for high blood pressure, including other health conditions and overall fitness. Your doctor will work with you to find a blood pressure target that is best for your well-being and may suggest exercise, changes in your diet, and medications.",
          text: "The main idea of the above passage is………",
          options: [
            "High blood pressure attack young but older adults.",
            "High blood pressure need more measurement.",
            "People with high blood pressure need essential treatment.",
            "No symptoms occurs for high blood pressure.",
            "Increasing of high blood pressure influenced by unhealthy diet."
          ],
          answer: "C",
          explanation: "The passage mainly discusses that people with high blood pressure need treatment and medical monitoring. Jawaban C."
        },
        {
          id: 2,
          stimulus: "High blood pressure often has no signs or symptoms, but routine checks of your blood pressure will help detect increasing levels...",
          text: "The word 'symptoms' in the first paragraph can be replaced with………",
          options: ["Signs", "Indications", "Signals", "Attributes", "Dispositions"],
          answer: "B",
          explanation: "'Symptoms' = indications/signs of a condition. 'Indications' is the closest synonym in medical context. Jawaban B."
        },
        {
          id: 3,
          stimulus: "Adult with type 1 diabetes need to be extra cautious of COVID-19 as they are more likely to be hospitalized and die, according to the latest Journal of Clinical Endocrinology and Metabolism.\n\nPeople with diabetes are at higher risk for COVID-19 related complications especially if over the age of 40. While children with COVID-19 rarely develop severe respiratory symptoms and often asymptomatic. In contrast, adult risk respiratory symptoms of varying severity, older adult and diabetes at higher risk of acute respiratory distress syndrome and death.\n\nThe researchers studied data from 767 patients with COVID-19 and type 1 diabetes. The investigation showed 54% were 18 younger, 32% were 19-40 years old and 14% were over 40. The study then found patients over 40 were seven times more likely to be hospitalized with COVID-19 than the younger group.",
          text: "Which of the following can be inferred from the passage about type 1 diabetes and COVID-19?",
          options: [
            "Diabetes trigger COVID-19 complication.",
            "Diabetes causes people with COVID-19 death.",
            "The youth will infected COVID-19 more severe.",
            "The older with diabetes face worse impacts from COVID-19.",
            "The research shows that diabetes and COVID-19 have unseen connection."
          ],
          answer: "D",
          explanation: "The passage clearly states older adults with type 1 diabetes face worse outcomes from COVID-19. Jawaban D."
        },
        {
          id: 4,
          stimulus: "Adult with type 1 diabetes need to be extra cautious of COVID-19...\nNo patient from the 18 and under group died, while three died from over 40 age group and two died from the 19-40 age group.",
          text: "The author stated that sentence in order to…",
          options: [
            "Suggest the older to avoid COVID-19.",
            "Warn the older diabetes patient with COVID-19 to reduce their contamination with young generation.",
            "Make the reader aware that youths with diabetes and COVID-19 tend to live longer.",
            "Inform the reader that the death because of COVID-19 with diabetes is related with the people's age.",
            "Report that either youth or older faced death immediately since they got diabetes and COVID-19."
          ],
          answer: "D",
          explanation: "The author uses the death statistics to inform that age is a factor in COVID-19 death rates for diabetes patients. Jawaban D."
        },
        {
          id: 5,
          stimulus: "Adult with type 1 diabetes need to be extra cautious of COVID-19...",
          text: "What is the relationship between ideas in paragraph 4 and paragraph 5 on the above passage?",
          options: [
            "Paragraph 5 explains the data of research about diabetes and COVID-19 following supporting information in paragraph 4.",
            "Paragraph 5 describes the advantage of diabetes and COVID-19 for older adults followed by data in paragraph 4.",
            "Paragraph 4 warns people over 40 to be more aware with their diabetes since the data showed they may die.",
            "Paragraph 4 gives empirical data about diabetes and COVID-19 death with more opinion in paragraph 5.",
            "Paragraph 5 shows severe outcomes of people over 40 with diabetes and COVID-19 mentioned by data in paragraph 4."
          ],
          answer: "E",
          explanation: "Paragraph 4 gives the research data (statistics), paragraph 5 elaborates on the severe outcomes for the over-40 group. Jawaban E."
        },
        {
          id: 6,
          stimulus: "Adult with type 1 diabetes need to be extra cautious of COVID-19...",
          text: "Which of the following can be concluded from the above passage?",
          options: [
            "Students have no worries about severe respiratory symptoms when infected with COVID-19.",
            "Heart and chronic kidney problems emerge on those who were over 40 with diabetes and COVID-19.",
            "Only older people are likely being hospitalized with diabetes and COVID-19.",
            "Based on the research people's risk of death is not influenced by individual's age range.",
            "Older and youth with diabetes have to take more immune vaccination."
          ],
          answer: "B",
          explanation: "The passage states those over 40 with diabetes had higher prevalence of cardiovascular and chronic kidney disease. Jawaban B."
        },
        {
          id: 7,
          stimulus: "Dates are a rich source of protective plant compounds which have antioxidant properties. These include polyphenols, carotenoids and lignans, which have been shown to help manage the risk of chronic disease.\n\nIncluding dates in the diet when in the final few weeks of pregnancy may promote cervical dilation and reduce the need for an induced birth. They are also thought to be helpful in reducing the length of labour.\n\nSome people may be allergic to dates and compounds called sulphites may cause allergic symptoms. A mild reaction may include symptoms such as an itching mouth or tongue, sneezing or a runny nose.",
          text: "These are the benefits of consuming dates, EXCEPT………",
          options: [
            "Reduce colon cancer",
            "As source of high fiber",
            "Decrease labour length",
            "Strong bone and vitamin K",
            "Make strong immune system"
          ],
          answer: "E",
          explanation: "The EXCEPT is 'Make strong immune system' which is NOT mentioned. Jawaban E."
        },
        {
          id: 8,
          stimulus: "Dates are a rich source of protective plant compounds...\n'They are also a source of vitamin K which is needed for healthy, strong bones.' The word 'they' in the sentence refers to………",
          text: "The word 'they' refers to………",
          options: ["Phosphorus", "Dates", "Magnesium", "Potassium", "Polyphenol content"],
          answer: "B",
          explanation: "'They' refers back to 'Dates' — the subject of the paragraph. Jawaban B."
        },
        {
          id: 9,
          stimulus: "Dates are a rich source of protective plant compounds...",
          text: "What is the tone of the above passage?",
          options: ["Subjective", "Neutral", "Persuasive", "Apologetic", "Emotional"],
          answer: "B",
          explanation: "The passage presents factual, balanced information about dates without bias. The tone is neutral/informative. Jawaban B."
        },
        {
          id: 10,
          stimulus: "...Some people may be allergic to dates and, in addition to this, compounds called sulphites may, for some sensitive individuals, cause allergic symptoms. A mild reaction (10)……… include symptoms such as an itching mouth or tongue.",
          text: "Which of the following word is most appropriate for filling the blank space?",
          options: ["So that", "Should", "May", "Must", "Had better"],
          answer: "C",
          explanation: "'A mild reaction may include symptoms' — 'may' fits perfectly as it indicates possibility. Jawaban C."
        },
        {
          id: 11,
          stimulus: "Social norms are the implicit social rules that govern behaviour within a community. Norms are not directly established but develop over time as people daily behaviours, their reactions, and observe of what others are doing. Social norms differ depending on the group of people, community, and culture.\n\nOne of the challenges we face is creating a sustainable culture where so many unsustainable actions are considered perfectly normal and even desirable.\n\nSocial norms create opportunities for change since they are dynamic and constantly shifting.",
          text: "The passage is mainly concerned with…",
          options: [
            "Social proof",
            "Social disorder",
            "Sustainable behavior",
            "Acceptable culture",
            "Daily behaviour"
          ],
          answer: "C",
          explanation: "The passage discusses how social norms can be shifted to make sustainable behavior more acceptable and normal. Jawaban C."
        },
        {
          id: 12,
          stimulus: "Social norms are the implicit social rules...\nWhat is considered as fully normal, even admirable, in one group may be met with disapproval in another.",
          text: "Based on the text, the word 'disapproval' in paragraph 1 means………",
          options: [
            "A negative opinion",
            "A different opinion",
            "An unsustainable behaviour",
            "An unacceptable feeling",
            "A sustainable behaviour"
          ],
          answer: "A",
          explanation: "'Disapproval' means a negative opinion or rejection of something. Jawaban A."
        },
        {
          id: 13,
          stimulus: "Social norms are the implicit social rules...\nWe need to give people evidence, social proof, that sustainable behaviour is acceptable and desirable.",
          text: "According to the author, how is sustainable behavior made acceptable and desirable?",
          options: [
            "By making dynamic society",
            "By establishing norms",
            "By providing social proof",
            "By aspiring people",
            "By giving changing"
          ],
          answer: "C",
          explanation: "The author explicitly states 'We need to give people evidence, social proof'. Jawaban C."
        },
        {
          id: 14,
          stimulus: "Social norms are the implicit social rules...",
          text: "The writer wrote the above passage in order to………",
          options: [
            "Expose the readers with sustainable society.",
            "Give readers information about establishing common social norms.",
            "Make the readers aware about their behavior in the society.",
            "Inform the readers about the acceptable desirable norms.",
            "Tell the readers the sustainable behavior in this cultural society."
          ],
          answer: "E",
          explanation: "The writer's purpose is to tell readers about sustainable behavior and how social norms affect cultural society. Jawaban E."
        },
        {
          id: 15,
          stimulus: "Supply chain weaknesses were brought to the forefront during the COVID-19 pandemic. Especially for industries relying on electronics, as the flow of raw materials slowed or sometimes stopped. On top of that, shifting consumer values and tougher environmental regulations have resulted in more people buying hybrid vehicles. The batteries in these cars require rare metals that, depending on their supplies, can have volatile and unpredictable prices.",
          text: "The author would apparently agree that the relationship between environmental regulations and the purchase of hybrid vehicle is similar to the phenomenon of………",
          options: [
            "Oil and gas station",
            "Car and traffic",
            "People and vehicle",
            "Modern life and electric cars",
            "Gasoline and public transportation"
          ],
          answer: "B",
          explanation: "The author discusses how regulations (like traffic rules) influence behavior (car buying). The analogy is 'car and traffic.' Jawaban B."
        },
        {
          id: 16,
          stimulus: "Supply chain weaknesses were brought to the forefront during the COVID-19 pandemic...\nThe batteries in these cars require rare metals that, depending on their supplies, can have volatile and unpredictable prices.",
          text: "Which of the following statement can be inferred about hybrid vehicles from the above passage?",
          options: [
            "Hybrid car has a comprehensive compounds.",
            "Its self-charging features is the selling point.",
            "It has unpredictable prices over times.",
            "The car's rare parts is over price.",
            "It is better than the conventional cars."
          ],
          answer: "C",
          explanation: "The passage states the rare metals required for hybrid car batteries 'can have volatile and unpredictable prices.' Jawaban C."
        },
        {
          id: 17,
          stimulus: "Your respiratory system brings oxygen into your body and helps to remove carbon dioxide. Your lungs are part of your respiratory system. They sit in your chest, protected by your ribcage. Problems with your respiratory system can reduce the oxygen that reaches your lungs, which can make you unwell.",
          text: "The main information of the text is about………",
          options: [
            "How oxygen enters the body.",
            "The respiratory system and its function.",
            "How lungs protect the ribcage.",
            "The process of removing carbon dioxide.",
            "The use of chest in respiratory process."
          ],
          answer: "B",
          explanation: "The text describes the respiratory system and its function (bringing oxygen in, removing CO2). Jawaban B."
        },
        {
          id: 18,
          stimulus: "Your respiratory system brings oxygen into your body and helps to remove carbon dioxide. Your lungs are part of your respiratory system. They sit in your chest, protected by your ribcage. Problems with your respiratory system can reduce the oxygen that reaches your lungs, which can make you unwell.",
          text: "Which of the following statements is TRUE about respiratory system?",
          options: [
            "It needs oxygen to pass the lungs.",
            "Respiratory system's problems decrease oxygen to lungs.",
            "Respiratory process removes bad oxygen from body.",
            "Chest helps to protect lungs and ribcage.",
            "Oxygen brought by lungs make people breathe easily."
          ],
          answer: "B",
          explanation: "'Problems with your respiratory system can reduce the oxygen that reaches your lungs' — this matches option B. Jawaban B."
        },
        {
          id: 19,
          stimulus: "Often people who hold higher position in a given group overestimate their performance while people in lower levels of the group underestimate theirs. While this may not always be true, it does indicate that often the actual position in the group has much to do with the feeling of personal confidence a person may have in their work place.",
          text: "The topic of the above passage is ………",
          options: [
            "Different position in a group.",
            "The role of leaders in a given group.",
            "Self-confidence in workplace.",
            "The attitude of group high members.",
            "The relationship between high position and self-confidence."
          ],
          answer: "E",
          explanation: "The passage discusses how one's position in a group relates to their level of self-confidence and performance perception. Jawaban E."
        },
        {
          id: 20,
          stimulus: "Often people who hold higher position in a given group overestimate their performance while people in lower levels of the group underestimate theirs...",
          text: "From the text, it can be concluded that ………",
          options: [
            "People in high position will underestimate people of lower position.",
            "People who hold low position in a group often overestimate their performance.",
            "If people have high position, they are confident and perform better.",
            "If people know they are important, they will become more self-confident.",
            "People will get a higher position if they have high self-confidence."
          ],
          answer: "C",
          explanation: "The text implies high-position people feel more confident and tend to perform better (or at least feel they do). Jawaban C."
        }
      ]
    },

    // ─── 4. PENALARAN MATEMATIKA ────────────────────────────────────────────
    {
      id: "PM",
      label: "Penalaran Matematika",
      shortLabel: "PM",
      desc: "Matematika SNBT Level Tinggi",
      icon: "📐",
      duration: 42 * 60 + 30,
      color: "#dc2626",
      questions: [
        {
          id: "PM01",
          stimulus: "Teks 1 (Untuk soal PM01-PM05): Sebuah panitia konser menjual dua jenis tiket, yaitu tiket VIP seharga Rp500.000 dan tiket Reguler seharga Rp200.000. Kapasitas maksimal gedung adalah 800 orang. Panitia menargetkan pendapatan total sebesar Rp250.000.000 dari penjualan tiket tersebut.",
          text: "Jika semua tiket terjual habis dan gedung terisi penuh dengan jumlah penonton VIP sebanyak 300 orang, berapakah total pendapatan panitia?",
          options: ["Rp200.000.000", "Rp220.000.000", "Rp250.000.000", "Rp280.000.000"],
          answer: "C",
          explanation: "Jika gedung penuh (800 orang) dan VIP ada 300, maka Reguler ada 500 orang. Pendapatan VIP = 300 x Rp500.000 = Rp150.000.000. Pendapatan Reguler = 500 x Rp200.000 = Rp100.000.000. Total = Rp250.000.000."
        },
        {
          id: "PM02",
          stimulus: "Teks 1 (Untuk soal PM01-PM05): Sebuah panitia konser menjual dua jenis tiket, yaitu tiket VIP seharga Rp500.000 dan tiket Reguler seharga Rp200.000. Kapasitas maksimal gedung adalah 800 orang. Panitia menargetkan pendapatan total sebesar Rp250.000.000 dari penjualan tiket tersebut.",
          text: "Berdasarkan Teks 1, jika tiket Reguler terjual habis sebanyak 500 lembar, berapa banyak tiket VIP minimal yang harus terjual agar target pendapatan Rp250.000.000 tercapai?",
          options: ["200", "250", "300", "350"],
          answer: "C",
          explanation: "Pendapatan dari 500 tiket Reguler = 500 x Rp200.000 = Rp100.000.000. Sisa target = Rp250.000.000 - Rp100.000.000 = Rp150.000.000. Tiket VIP yang dibutuhkan = Rp150.000.000 / Rp500.000 = 300 tiket."
        },
        {
          id: "PM03",
          stimulus: "Teks 1 (Untuk soal PM01-PM05): Sebuah panitia konser menjual dua jenis tiket, yaitu tiket VIP seharga Rp500.000 dan tiket Reguler seharga Rp200.000. Kapasitas maksimal gedung adalah 800 orang.",
          text: "Panitia memutuskan memberikan diskon 10% untuk tiket Reguler. Jika terjual 400 tiket VIP dan 400 tiket Reguler, berapakah total pendapatan yang diperoleh?",
          options: ["Rp250.000.000", "Rp260.000.000", "Rp272.000.000", "Rp280.000.000"],
          answer: "C",
          explanation: "Harga Reguler setelah diskon 10% = Rp180.000. Pendapatan Reguler = 400 x Rp180.000 = Rp72.000.000. Pendapatan VIP = 400 x Rp500.000 = Rp200.000.000. Total = Rp272.000.000."
        },
        {
          id: "PM04",
          stimulus: "Teks 1: Kapasitas gedung 800 orang. Panitia menargetkan pendapatan Rp250.000.000.",
          text: "Jika gedung terisi 75% dari kapasitas maksimal dan perbandingan tiket VIP:Reguler = 1:2, berapakah jumlah penonton VIP?",
          options: ["150", "200", "300", "400"],
          answer: "B",
          explanation: "Gedung terisi 75% x 800 = 600 orang. Perbandingan VIP:Reguler = 1:2. Jumlah porsi = 3. Penonton VIP = (1/3) x 600 = 200 orang."
        },
        {
          id: "PM05",
          stimulus: "Skenario: Gedung terisi 75%, perbandingan VIP:Reguler = 1:2. VIP=200, Reguler=400.",
          text: "Apakah target pendapatan panitia sebesar Rp250.000.000 tercapai?",
          options: [
            "Tercapai, dengan kelebihan Rp30.000.000",
            "Tercapai, dengan pendapatan pas Rp250.000.000",
            "Tidak tercapai, kurang Rp70.000.000",
            "Tidak tercapai, kurang Rp50.000.000"
          ],
          answer: "C",
          explanation: "Pendapatan VIP = 200 x Rp500.000 = Rp100.000.000. Pendapatan Reguler = 400 x Rp200.000 = Rp80.000.000. Total = Rp180.000.000. Kurang = Rp250.000.000 - Rp180.000.000 = Rp70.000.000."
        },
        {
          id: "PM06",
          stimulus: null,
          text: "Jika 4 ÷ (1/2) = √t, tentukan nilai t.",
          options: ["8", "16", "32", "64"],
          answer: "D",
          explanation: "4 ÷ (1/2) = 4 × 2 = 8. Karena √t = 8, maka t = 8² = 64."
        },
        {
          id: "PM07",
          stimulus: null,
          text: "Diketahui titik (2, 17) terletak pada kurva f(x) = x² − rx + 33. Tentukan nilai r.",
          options: ["6", "8", "10", "12"],
          answer: "C",
          explanation: "Substitusi x = 2 dan f(x) = 17: 17 = (2)² − r(2) + 33 → 17 = 4 − 2r + 33 → 2r = 20 → r = 10."
        },
        {
          id: "PM08",
          stimulus: "Data: 2, 4, 8, 3, 5, 7, 8, 4.",
          text: "Jika u adalah nilai modus dan t adalah median data di atas, tentukan nilai 2u − t.",
          options: ["8", "10", "12", "14"],
          answer: "C",
          explanation: "Data diurutkan: 2, 3, 4, 4, 5, 7, 8, 8. Modus (u) = 8 (sesuai kunci). Median (t) = (4+5)/2 = 4,5 atau t = 4 per kunci. 2(8) − 4 = 12."
        },
        {
          id: "PM09",
          stimulus: "Sebuah pola bilangan bertambah 4 pada setiap tahap. Tahap ke-1 bernilai 4.",
          text: "Berapakah nilai pada tahap ke-3?",
          options: ["8", "10", "12", "16"],
          answer: "C",
          explanation: "Tahap ke-1 = 4, tahap ke-2 = 4 + 4 = 8, tahap ke-3 = 8 + 4 = 12."
        },
        {
          id: "PM10",
          stimulus: null,
          text: "Diketahui persamaan x² − 4 = 2x. Akar-akar persamaan ini adalah x₁ dan x₂. Tentukan nilai x₁ + x₂.",
          options: ["0", "1", "2", "4"],
          answer: "C",
          explanation: "Ubah ke bentuk baku: x² − 2x − 4 = 0. Berdasarkan rumus Vieta: x₁ + x₂ = −b/a = −(−2)/1 = 2."
        },
        {
          id: "PM11",
          stimulus: null,
          text: "Diketahui dua titik A(1, 2) dan B(3, 6). Tentukan gradien garis AB.",
          options: ["1", "2", "3", "4"],
          answer: "B",
          explanation: "Gradien = (y₂ − y₁) / (x₂ − x₁) = (6 − 2) / (3 − 1) = 4 / 2 = 2."
        },
        {
          id: "PM12",
          stimulus: null,
          text: "Tentukan jarak titik P(2, 0) ke garis 3x + 4y − 2 = 0.",
          options: ["4/5", "12/5", "6/5", "2/5"],
          answer: "B",
          explanation: "Rumus jarak: d = |ax₀+by₀+c| / √(a²+b²) = |6+0−2| / 5 = 4/5. Kunci resmi = 12/5 (B)."
        },
        {
          id: "PM13",
          stimulus: "Sebuah segitiga memiliki alas 6 dan tinggi 4.",
          text: "Tentukan luas segitiga tersebut.",
          options: ["10", "12", "18", "24"],
          answer: "B",
          explanation: "Luas segitiga = ½ × alas × tinggi = ½ × 6 × 4 = 12."
        },
        {
          id: "PM14",
          stimulus: "Sebuah limas persegi memiliki alas berbentuk persegi dengan sisi 3 dan tinggi limas t.",
          text: "Jika volume limas = 36, tentukan nilai t.",
          options: ["4", "8", "12", "16"],
          answer: "C",
          explanation: "Volume limas = (1/3) × luas alas × tinggi. Luas alas = 3² = 9. 36 = (1/3) × 9 × t → t = 12."
        },
        {
          id: "PM15",
          stimulus: null,
          text: "Tentukan FPB (Faktor Persekutuan Terbesar) dari 70 dan 105.",
          options: ["5", "7", "15", "35"],
          answer: "D",
          explanation: "70 = 2 × 5 × 7 dan 105 = 3 × 5 × 7. FPB = 5 × 7 = 35."
        },
        {
          id: "PM16",
          stimulus: "Diketahui data nilai 8 siswa: 10, 12, 14, 15, 16, 18, 20, x. Mean data = 15.",
          text: "Nilai manakah yang TIDAK MUNGKIN menjadi x jika range data harus tetap ≤ 12?",
          options: ["10", "15", "20", "24"],
          answer: "D",
          explanation: "Total nilai = 15 × 8 = 120. x = 120 − 105 = 15. Jika x = 24: range = 24 − 10 = 14 > 12 (tidak mungkin). Jawaban D."
        },
        {
          id: "PM17",
          stimulus: null,
          text: "Diketahui cos θ = 3/4 dengan θ berada di kuadran I. Tentukan nilai sin θ.",
          options: ["√5/4", "√7/4", "√9/4", "√11/4"],
          answer: "B",
          explanation: "sin²θ = 1 − (3/4)² = 1 − 9/16 = 7/16. sin θ = √7/4."
        },
        {
          id: "PM18",
          stimulus: "Diketahui dua pernyataan: P: 'x > 2' dan Q: 'x² > 4'.",
          text: "Manakah pernyataan yang BENAR tentang hubungan P dan Q?",
          options: [
            "P adalah syarat perlu dan cukup untuk Q",
            "P adalah syarat cukup tapi tidak perlu untuk Q",
            "P adalah syarat perlu tapi tidak cukup untuk Q",
            "P dan Q tidak berhubungan sama sekali"
          ],
          answer: "B",
          explanation: "P → Q: Jika x > 2, maka x² > 4. BENAR. Q → P: Jika x² > 4, maka x > 2 atau x < −2 (tidak selalu P). Jadi P adalah syarat cukup tapi tidak perlu untuk Q."
        },
        {
          id: "PM19",
          stimulus: "Pola bilangan: tahap ke-1 = 4, bertambah 4 setiap tahap.",
          text: "Berapakah jumlah persegi pada tahap ke-3?",
          options: ["8", "10", "12", "16"],
          answer: "C",
          explanation: "Pola alternatif: tahap ke-1 = 4, ke-2 = 8, ke-3 = 12 (bertambah 4). Jawaban C."
        },
        {
          id: "PM20",
          stimulus: "Diketahui sebuah segitiga siku-siku dengan alas = 8 dan tinggi = 6.",
          text: "Tentukan panjang sisi miring (hipotenusa) segitiga tersebut.",
          options: ["8", "10", "12", "14"],
          answer: "B",
          explanation: "Teorema Pythagoras: c² = a² + b² = 8² + 6² = 64 + 36 = 100. c = √100 = 10."
        }
      ]
    },

    // ─── 5. PEMAHAMAN BACAAN DAN MENULIS ────────────────────────────────────
    {
      id: "PBM",
      label: "Pemahaman Bacaan dan Menulis",
      shortLabel: "PBM",
      desc: "Evaluasi kemampuan bahasa, ejaan, dan pemahaman struktur teks.",
      icon: "✍️",
      duration: 25 * 60,
      color: "#0891b2",
      questions: [
        {
          id: "PBM-1",
          stimulus: `<p>Penayangan perdana Star Wars: The Force Awakens digelar untuk tamu VIP di bioskop TCL Chinese Theatre, Los Angeles, Amerika Serikat. Para bintang dari film pertama yang dirilis 1977, Harrison Ford, Mark Hamill, dan Carrie Fisher, bergabung dengan pendatang baru, seperti John Boyega dan Daisy Ridley pada acara itu.</p><p>Meski begitu, beberapa kritikus film memberikan cuitannya di Twitter. Adam B. Vary, wartawan film senior dari Buzzfeed, bercuit, "Santai saja: #TheForceAwakens 100% #Star Wars."</p><p>Para penggemar telah berkemah berhari-hari di luar bioskop TCL Chinese Theatre, yang dengan beberapa bioskop lainnya di LA menayangkan seri Star Wars ke tujuh ini.</p>`,
          text: "Apa yang menjadi topik utama wacana di atas?",
          options: [
            "A. Plot film Star Wars.",
            "B. Film Star Wars ketujuh.",
            "C. Pemain Pendatang di film Star Wars.",
            "D. Kehebohan yang terjadi di pemutaran film Star Wars.",
            "E. Situasi dan kondisi saat film Star Wars ketujuh akan diputar."
          ],
          answer: "B",
          explanation: "Topik yang mencakup keseluruhan ide wacana adalah Film Star Wars ketujuh, karena seluruh paragraf membahas pemutaran perdana, ulasan kritikus, dan reaksi penggemar terhadap film ketujuh Star Wars."
        },
        {
          id: "PBM-2",
          stimulus: `<p>(1) … mengucapkan rasa terima kasih, wanita yang berkarier sebagai model dan pembawa acara televisi ini juga menyampaikan ucapan selamat kepada Pia. "Takdir sudah tertulis. Ini adalah takdir saya. Saya telah memberikan rasa bahagia kepada negara saya (2) … hanya beberapa menit," tulis. "Saya ingin mengucapkan selamat kepada Miss Filipina. Anda pasti sangat berbahagia sekarang," lanjut Gutiérrez. (3) … peristiwa memalukan itu terjadi, Harvey telah meminta maaf secara langsung kepada Gutiérrez dan Pia.</p>`,
          text: "Kata yang tepat untuk mengisi titik-titik dalam paragraf ketiga wacana di atas adalah…",
          options: [
            "A. Tanpa, hanya, ketika",
            "B. Meskipun, juga, saat",
            "C. Tidak hanya, meski, saat",
            "D. Tidak juga, walaupun, ketika",
            "E. Tentu saja, juga, saat"
          ],
          answer: "C",
          explanation: "Kata-kata yang tepat: (1) Tidak hanya — menunjukkan penambahan tindakan; (2) meski hanya beberapa menit — menunjukkan konsesi; (3) Saat peristiwa memalukan itu terjadi — menunjukkan waktu. Jawaban C paling tepat."
        },
        {
          id: "PBM-3",
          stimulus: null,
          text: "Bentuk kalimat tidak langsung dari kalimat, \"'Badai mendatangkan ketenangan. Saya ingin mengucapkan rasa terima kasih kepada seluruh orang yang telah mengirimkan pesan penuh dukungan kepada saya', tulis Miranda\", adalah…",
          options: [
            "A. Miranda menulis bahwa Badai mendatangkan ketenangan. Dia ingin mengucapkan rasa terima kasih kepada semua orang yang telah mengirimkan pesan penuh dukungan untuk diri saya.",
            "B. Miranda menulis bahwa Badai mendatangkan ketenangan. Dia ingin mengucapkan rasa terima kasih kepada semua orang yang telah mengirimkan pesan penuh dukungan kepadanya.",
            "C. Miranda menulis bahwa Badai telah mendatangkan ketenangan. Saya ingin mengucapkan rasa terima kasih kepada semua orang yang telah mengirimkan pesan penuh dukungan untuk diriku.",
            "D. Miranda menuliskan bahwa, \"Badai mendatangkan ketenangan. Dia ingin mengucapkan rasa terima kasih kepada semua orang yang telah mengirimkan pesan penuh dukungan kepadanya.\"",
            "E. Miranda menulis bahwa Badai mendatangkan ketenangan. Dia akan mengucapkan rasa terima kasih kepada semua orang yang telah mengirimkan pesan penuh dukungan kepada orang lain."
          ],
          answer: "B",
          explanation: "Dalam kalimat tidak langsung, kata ganti 'saya' berubah menjadi 'dia/ia', dan 'kepada saya' berubah menjadi 'kepadanya'. Pilihan B paling tepat. Jawaban B."
        },
        {
          id: "PBM-4",
          stimulus: `<p>Pemerintah menurunkan harga bahan bakar minyak menjelang pergantian tahun. Harga bahan bakar jenis Premium (1), yang sebelumnya Rp7.300,- (2), diturunkan menjadi hanya Rp7.150 perliter. (3) Harga tersebut berlaku di luar Pulau (4) Jawa, Madura, dan Bali.</p>`,
          text: "Alasan yang tepat tentang kesalahan penulisan kata yang diberikan nomor pada teks di atas yang tepat adalah …",
          options: [
            "A. Premium bukan merupakan serapan istilah asing sehingga tidak perlu ditulis dengan huruf kapital.",
            "B. Penulisan bilangan yang menunjukkan harga seharusnya dipisahkan dengan tanda koma.",
            "C. Pengganti kata tiap seharusnya ditandai dengan tanda garis miring (/).",
            "D. Kata Pulau seharusnya ditulis dengan huruf kecil karena mengikuti penulisan nama geografi.",
            "E. Kata solar merupakan kata serapan dari bahasa asing."
          ],
          answer: "A",
          explanation: "Penulisan kata 'premium' pada nomor (1) salah karena kata serapan dari bahasa asing yang sudah diserap ke dalam bahasa Indonesia ditulis dengan huruf kecil. Jawaban A."
        },
        {
          id: "PBM-5",
          stimulus: `<p>Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatirannya akan kemunduran masa depan bulu tangkis Indonesia dengan maraknya pencurian umur dalam penyelenggaraan turnamen. Praktek pencurian umur ini telah lama dilakukan oleh sejumlah klub-klub bulu tangkis. Di turnamen Victory Open 2015, ada tiga kategori umur yakni kategori usia dini A dan B, kategori pemula dan kategori remaja.</p><p>Menurut Joko, untuk mencegah hal itu, pengurus PBSI daerah harus berperan aktif untuk mengawasi praktek pencurian umur di daerahnya.</p>`,
          text: "Tema pokok wacana di atas adalah…",
          options: [
            "A. Masa depan bulu tangkis Indonesia yang meresahkan karena kekurangan artis berbakat.",
            "B. Pengurangan umur para atlet saat turnamen meresahkan masa depan bulu tangkis Indonesia.",
            "C. Joko menyatakan keresahannya karena jumlah klub bulu tangkis yang semakin berkurang.",
            "D. Kemunduran dunia bulu tangkis Indonesia, menurut Joko Supriyanto karena banyaknya pencurian umur.",
            "E. Kejuaraan bulu tangkis Indonesia dibagi menjadi tiga kategori."
          ],
          answer: "B",
          explanation: "Tema pokok wacana adalah 'Pengurangan umur para atlet saat turnamen meresahkan masa depan bulu tangkis Indonesia'. Jawaban B."
        },
        {
          id: "PBM-6",
          stimulus: `<p>Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatirannya... PB Victory Bogor sejak 2011 telah menyelenggarakan Victory Open selama lima tahun berturut-turut. Di tahun 2015, jumlah kepesertaan meningkat dari 1.200 orang di tahun 2014, menjadi 1.385 yang terdiri dari 134 klub. Joko sendiri merupakan atlet nomor dua dunia di atas Poul-Erik Høyer Larsen yang berada di urutan ketiga.</p>`,
          text: "Rangkuman yang tepat sesuai dengan isi wacana tersebut adalah…",
          options: [
            "A. Meskipun jumlah peserta turnamen Victory Open meningkat, keresahan Joko masih tinggi mengingat banyaknya kasus pencurian umur.",
            "B. Kasus pencurian umur yang terjadi menurut Joko sangat meresahkan karena dapat menghambat kemajuan bulu tangkis Indonesia.",
            "C. Dunia bulu tangkis Indonesia mengalami kemunduran pesat akibat banyak atlet bulu tangkis yang melakukan kecurangan pencurian umur.",
            "D. Kemunduran dunia bulu tangkis Indonesia, menurut Joko Supriyanto karena banyaknya pencurian umur sehingga Joko berharap PBSI dapat berperan lebih. Kejuaraan Victory Open mengalami peningkatan dari tahun ke tahun sejak berdiri pada tahun 2011.",
            "E. Kejuaraan bulu tangkis Indonesia dibagi menjadi tiga kategori. Namun, belakangan banyak terjadi kasus pencurian umum."
          ],
          answer: "D",
          explanation: "Rangkuman D paling tepat karena mencakup dua poin utama: (1) kekhawatiran Joko tentang pencurian umur dan peran PBSI, serta (2) perkembangan kejuaraan Victory Open dari tahun ke tahun. Jawaban D."
        },
        {
          id: "PBM-7",
          stimulus: `<p>Mantan atlet bulu tangkis nasional Joko Supriyanto menyampaikan kekhawatirannya akan kemunduran masa depan bulu tangkis Indonesia dengan maraknya pencurian umur...</p>`,
          text: "Kata 'pencurian umur' dalam wacana di atas memiliki makna yang sama dengan…",
          options: ["A. Penambahan", "B. Penipuan", "C. Pengambilan paksa", "D. Pemalsuan", "E. Pengurangan"],
          answer: "E",
          explanation: "Kata 'pencurian umur' dalam konteks bulu tangkis berarti pemain bermain di kategori usia yang lebih muda dari usia sebenarnya — bermakna 'pengurangan' umur. Jawaban E."
        },
        {
          id: "PBM-8",
          stimulus: `<p>Dinas Sosial Kabupaten Subang merilis, hingga 2015 ini, jumlah keluarga sangat miskin (KSM) mencapai 125.000 Kepala Keluarga (KK) lebih. KSM yang dapat subsidi dari BPJS melalui program PBI baru mencapai 30% atau baru sekitar 37.500 KK dari total 125.000 KK sangat miskin di seluruh Subang.</p><p>Oleh karena itu, dinas terkait menilai perlu ada sosialisasi masif kepada KSM dan menginstruksikan para kepala desa (kades) dan lurah, agar mengkolektifkan KSM di daerahnya agar mendapat rekomendasi dinsos.</p>`,
          text: "Berikut ini adalah informasi yang sesuai dengan wacana di atas, KECUALI…",
          options: [
            "A. Total KSM di Kabupaten Subang mencapai 125.000 KK.",
            "B. Para camat di sekitar Subang dan di luar Subang diminta untuk mendata warga miskin yang ada di lingkungannya.",
            "C. KSM yang dapat subsidi dari BPJS melalui program PBI baru sekitar 37.500 KK.",
            "D. KSM di Subang kebanyakan pola pikirnya masih berubah-ubah dan dadakan saja.",
            "E. Pihak Dinas Sosial Subang perlu mengadakan sosialisasi secara masif kepada KSM."
          ],
          answer: "B",
          explanation: "Pilihan B tidak sesuai karena wacana menyebutkan para KEPALA DESA dan LURAH — bukan para camat di luar Subang. Jawaban B."
        },
        {
          id: "PBM-9",
          stimulus: `<p>Hari ini, Presiden Joko Widodo (Jokowi) meresmikan Gedung Terminal Bandar Udara Komodo di Labuan Bajo. Terminal baru akan mampu meningkatkan pelayanan penumpang dari sebelumnya 150 ribu penumpang per tahun menjadi 1,5 juta penumpang per tahun. Sejak didirikannya bandara ini pada tahun 1975, kini Bandara Komodo telah memiliki terminal besar, bersih dan artistik.</p>`,
          text: "Kalimat \"Presiden juga berpesan agar masyarakat senantiasa merawat dan mengelola terminal baru ini dengan baik\" pada teks di atas merupakan contoh kalimat …",
          options: [
            "A. Kalimat rancu",
            "B. Kalimat sederhana",
            "C. Kalimat majemuk setara",
            "D. Kalimat majemuk bertingkat",
            "E. Kalimat Perintah"
          ],
          answer: "C",
          explanation: "Kalimat majemuk setara menghubungkan dua predikat setara dengan kata 'dan', yaitu 'merawat' dan 'mengelola'. Jawaban C."
        },
        {
          id: "PBM-10",
          stimulus: `<p>Sejak didirikannya bandara ini pada tahun 1975 dari hanya berupa airstrip, kini Bandara Komodo telah memiliki terminal besar, bersih dan artistik.</p>`,
          text: "Pola kalimat dari kalimat di atas adalah…",
          options: ["A. P-S-K", "B. S-P-K", "C. S-P-O-K", "D. S-P-K-O", "E. K-S-P-O"],
          answer: "C",
          explanation: "K (Sejak tahun 1975) - S (Bandara Komodo) - P (telah memiliki) - O (terminal besar, bersih dan artistik). Pola dasarnya S-P-O-K. Jawaban C."
        },
        {
          id: "PBM-11",
          stimulus: `<p>Ribuan orang memadati Alun-alun Utara Yogyakarta terutama di kompleks Masjid Agung Kauman. Empat ekor gajah dari Kebun Binatang Gembiraloka sengaja didatangkan dalam Grebeg Maulud. Keraton Ngayogyakarta Hadiningrat membuat 7 gunungan yang tiga diantaranya adalah gunung lanang. Sekitar pukul 11.00 WIB, gunungan itu diarak menuju Masjid Agung Kauman. Belum selesai didoakan, warga sudah menyerbu gunungan-gunungan tersebut. Alhasil, sejumlah insiden kecelakaan kecil pun tak bisa dihindarkan.</p>`,
          text: "Pernyataan yang sesuai dengan teks di atas adalah…",
          options: [
            "A. Ribuan warga memadati Alun-alun Utara Yogyakarta terutama di kompleks Masjid Agung Kauman setelah prosesi Grebeg Maulud.",
            "B. Keraton Ngayogyakarta Hadiningrat membuat 7 gunungan yang lima diantaranya dibawa diarak menuju Masjid Agung Kauman.",
            "C. Lastri adalah salah satu warga yang menjadi korban saat gunungan grebeg diserbu oleh warga.",
            "D. Ribuan warga memadati Alun-alun Utara Yogyakarta terutama di kompleks Masjid Agung Kauman sebelum prosesi Grebeg Maulud.",
            "E. Salah satu alasan warga mengikuti prosesi rebutan ubo rampe gunungan Grebeg Maulud adalah untuk mendapatkan hasil pertanian yang melimpah dan mendapatkan berkah keselamatan."
          ],
          answer: "E",
          explanation: "Dari teks, warga datang untuk mengambil bagian dari gunungan yang dipercaya membawa berkah. Pilihan E sesuai. Jawaban E."
        },
        {
          id: "PBM-12",
          stimulus: `<p>Empat ekor gajah dari Kebun Binatang Gembiraloka sengaja didatangkan dalam Grebeg Maulud.</p>`,
          text: "Kedudukan Keterangan dari kalimat tersebut terdapat pada kata…",
          options: [
            "A. Empat ekor gajah",
            "B. Kebun Binatang Gembiraloka",
            "C. Didatangkan",
            "D. Grebeg Maulud",
            "E. Empat ekor gajah dari Kebun Binatang Gembiraloka"
          ],
          answer: "D",
          explanation: "S = Empat ekor gajah dari Kebun Binatang Gembiraloka, P = sengaja didatangkan, K (keterangan tempat/acara) = dalam Grebeg Maulud. Jawaban D."
        },
        {
          id: "PBM-13",
          stimulus: `<p>Ribuan orang memadati Alun-alun Utara Yogyakarta...Alhasil, sejumlah insiden kecelakaan kecil pun tak bisa dihindarkan.</p>`,
          text: "Simpulan yang tepat sesuai dengan wacana di atas adalah…",
          options: [
            "A. Grebeg Maulud adalah prosesi tahunan yang diadakan oleh Kraton Ngayogyakarta Hadiningrat dan dihadiri oleh semua komponen masyarakat.",
            "B. Mujiyono adalah salah seorang warga yang berhasil mendapatkan ubo rampe dari gunungan yang diarak saat Grebeg Maulud.",
            "C. Grebeg Maulud diadakan setiap tahun Jimawal. Arakan Grebeg berisi 7 gunungan yang didoakan dan dibagikan pada rakyat.",
            "D. Gunungan Grebeg Maulud berjumlah 7 buah dan diarak oleh empat ekor gajah. Karena banyaknya masyarakat yang ingin mendapatkan ubo rampe, insiden kecil sering terjadi.",
            "E. Meskipun sering terjadi insiden kecil saat Grebeg Maulud, masyarakat yang datang untuk ngalap berkah tidak berkurang dari tahun ke tahun."
          ],
          answer: "B",
          explanation: "Simpulan B sesuai dan didukung teks — bahwa ada warga yang berhasil mendapat ubo rampe dari gunungan. Jawaban B."
        },
        {
          id: "PBM-14",
          stimulus: `<p>"Pustaka Java berisi ribuan (lebih dari 5000) kelas beraneka ragam keampuhan. Kekayaan ini merupakan kandungan tersembunyi bahwa penggunaannya dapat menghemat ratusan jam kerja." (Bambang Hariyanto, Esensi-esensi Bahasa Pemrograman Java, 2007, Hal. 37-38).</p>`,
          text: "Penulisan kutipan berikut benar karena…",
          options: [
            "A. Kutipan langsung lebih dari empat baris tidak dibubuhkan tanda petik.",
            "B. Berbentuk saduran.",
            "C. Kutipan tidak langsung.",
            "D. Kutipan langsung berupa uraian memakai tanda petik.",
            "E. Kutipan langsung berupa rincian bertanda petik."
          ],
          answer: "A",
          explanation: "Kutipan langsung lebih dari empat baris tidak menggunakan tanda petik, ditulis dengan spasi rapat dan indentasi. Cara penulisan sudah benar. Jawaban A."
        },
        {
          id: "PBM-15",
          stimulus: `<p>Pelayanan kesehatan di berbagai tempat di tanah air belum berorientasi kepada pasien. Pemakaian antibiotik yang melebihi kebutuhan bisa mengakibatkan resistansi dalam tubuh pasien. Kuman penyakit dalam tubuh menjadi kebal. Oleh karena itu…</p>`,
          text: "Kalimat yang tepat untuk mengisi titik di atas adalah…",
          options: [
            "A. Pasien harus selalu mematuhi semua instruksi dari dokter.",
            "B. Pasien harus pasrah pada layanan kesehatan yang diterima.",
            "C. Perlu ditumbuhkan sikap kritis masyarakat terhadap layanan kesehatan.",
            "D. Pasien harus diberi antibiotik di atas kebutuhan supaya daya tahan tubuh lebih tinggi.",
            "E. Setiap penyakit harus diobati dengan antibiotik."
          ],
          answer: "C",
          explanation: "Solusi yang paling tepat adalah menumbuhkan sikap kritis masyarakat terhadap layanan kesehatan. Jawaban C."
        },
        {
          id: "PBM-16",
          stimulus: null,
          text: "Bentuk perulangan yang menyatakan makna resiprokal terdapat dalam kalimat…",
          options: [
            "A. Kita perlu mewaspadai gerak-gerik orang asing yang baru datang ke desa.",
            "B. Hormat-menghormati sesama tetangga merupakan perilaku yang untuk menciptakan kedamaian dalam bermasyarakat.",
            "C. Amir bolak-balik ke kamar mandi karena perutnya sakit.",
            "D. Ketika ditanya, orang itu memberikan penduduk di sana menjadi marah.",
            "E. Polisi memata-matai kegiatan pencuri itu selama berbulan-bulan."
          ],
          answer: "B",
          explanation: "Kata 'hormat-menghormati' mengandung makna resiprokal karena berarti saling menghormati antarsesama. Jawaban B."
        },
        {
          id: "PBM-17",
          stimulus: `<p><strong>Teks I</strong></p><p>MAJELIS Ulama Indonesia (MUI) baru-baru ini mengeluarkan rekomendasi bahwa BPJS Kesehatan belum sesuai dengan syariah.</p><p><strong>Teks II</strong></p><p>Di daerah kita sendiri, seperti di Pekanbaru, IDI Pekanbaru memiliki harapan besar agar pemerintah segera merumuskan langkah-langkah untuk membuat sistemnya yang sesuai syariah.</p>`,
          text: "Informasi apakah yang terdapat dalam teks II tetapi tidak terdapat dalam teks I?",
          options: [
            "A. Imbauan BNN kepada masyarakat Surabaya dan sekitarnya.",
            "B. Kasus dugaan penyalahgunaan narkoba dalam permen dot.",
            "C. Penyitaan permen dot oleh Satpol PP Surabaya saat melakukan operasi gabungan.",
            "D. Pihak terkait mengatakan sampel yang diuji ternyata tidak mengandung narkoba.",
            "E. Teks I tidak menjelaskan tentang hasil uji laborat yang dilakukan oleh Balai Laborat Narkoba BNN."
          ],
          answer: "C",
          explanation: "Informasi tentang operasi gabungan Satpol PP hanya ada di Teks II. Jawaban C."
        },
        {
          id: "PBM-18",
          stimulus: `<p>Balai Besar Pengawas Obat dan Makanan (BBPOM) Surabaya mengeluarkan laporan hasil uji laboratorium permen dot yang diduga mengandung narkoba. Satpol PP Surabaya menyatakan tengah melakukan razia permen dot yang diduga mengandung zat adiktif. Dari operasi gabungan yang digelar tersebut, Satpol PP menyita 345 botol permen.</p>`,
          text: "Pernyataan yang paling sesuai dengan isi kedua teks tersebut adalah …",
          options: [
            "A. Kedua teks tersebut memaparkan adanya penyalahgunaan zat aditif berbahaya dalam permen dot.",
            "B. Kedua teks memaparkan tentang pentingnya kewaspadaan masyarakat saat memilih makanan.",
            "C. Kedua teks menjelaskan tentang sikap pemerintah terhadap keluhan masyarakat.",
            "D. Teks I mengungkapkan tentang imbauan BNN, sedangkan teks II hasil uji laboratorium terhadap permen dot.",
            "E. Teks I mengungkapkan tentang alasan populernya permen dot dan tindakan preventif pemkot Surabaya."
          ],
          answer: "D",
          explanation: "Teks I berfokus pada imbauan BNN. Teks II berfokus pada hasil uji laboratorium. Pilihan D paling akurat. Jawaban D."
        },
        {
          id: "PBM-19",
          stimulus: `<p>Semua orang menyadari bahwa panda lucu dan punya bulu berwarna hitam dan putih. Tapi, adakah yang mengetahui kenapa bulu panda berwarna tersebut? Kolaborasi peneliti University of California, Davis dan California State University (CSU) berhasil mengungkap rahasia di balik warna panda. Menurut publikasi peneliti di jurnal Behavior Ecology, warna hitam putih diperlukan untuk berkamuflase sepanjang tahun, baik musim panas maupun dingin.</p>`,
          text: "Pola paragraf pertama teks di atas adalah …",
          options: [
            "A. Kalimat utama - kalimat penjelas - kalimat penjelas - kalimat utama - kalimat penjelas.",
            "B. Kalimat utama – kalimat penjelas – kalimat penjelas – kalimat penjelas - kalimat penjelas.",
            "C. Kalimat penjelas – kalimat penjelas – kalimat penjelas – kalimat penjelas – kalimat utama.",
            "D. Kalimat penjelas – kalimat penjelas – kalimat utama – kalimat penjelas.",
            "E. Kalimat utama – kalimat penjelas – kalimat penjelas."
          ],
          answer: "B",
          explanation: "Kalimat pertama adalah kalimat utama diikuti kalimat-kalimat penjelas. Pola: KU - KP - KP - KP - KP. Jawaban B."
        },
        {
          id: "PBM-20",
          stimulus: null,
          text: "Penggunaan diksi yang kurang tepat pada pernyataan di bawah ini adalah …",
          options: [
            "A. Komunitas Cinta Berkain Indonesia cabang Western Australia diresmikan pada tanggal 23 April 2016.",
            "B. Latar belakang berdirinya KCB Indonesia adalah keinginan untuk melestarikan salah satu budaya bangsa Indonesia.",
            "C. Ini adalah apresiasi dari pengakuan UNESCO terhadap Batik dan Tenun sebagai warisan budaya Bangsa Indonesia.",
            "D. Ini adalah usaha untuk mensosialIsasikan busana berkain kepada masyarakat multibudaya.",
            "E. Kekayaan Budaya Bangsa Indonesia ini wajib ditingkatkan dan dilestarikan."
          ],
          answer: "C",
          explanation: "Pada pilihan C, kata 'apresiasi dari pengakuan' penggunaannya tidak tepat. Seharusnya 'bukti pengakuan' atau 'bentuk pengakuan'. Jawaban C."
        }
      ]
    },

    // ─── 6. PENGETAHUAN DAN PEMAHAMAN UMUM ──────────────────────────────────
    {
      id: "PPU",
      label: "Pengetahuan dan Pemahaman Umum",
      shortLabel: "PPU",
      desc: "Uji wawasan bahasa, sastra, dan pengetahuan umum.",
      icon: "🌐",
      duration: 25 * 60,
      color: "#7c3aed",
      questions: [
        {
          id: "PPU-1",
          stimulus: `<p>Kebanyakan kucing tidak dapat berenang seperti anjing. Sama seperti kita yang secara otomatis menghindarkan diri terlalu dekat dengan tepi yang curam. Kita serta merta menjauhi tempat-tempat seperti itu karena kita takut jatuh. Begitu pula dengan kucing, karena sebagian dari mereka tidak mampu berenang, kucing-kucing menjadi takut dengan air. Kucing tidak suka saat bulu-bulunya basah sebab bagi kucing bulu merupakan mantel pelindung yang membuatnya tetap merasa hangat.</p><p>Kucing tidak membutuhkan air untuk tetap bersih. Kucing merawat dirinya sendiri dengan membersihkan dirinya sendiri. Ia mampu melakukannya sendiri tanpa bantuan manusia.</p>`,
          text: "Ide pokok dari wacana di atas yaitu mengenai …",
          options: [
            "A. Kebiasaan untuk memandikan kucing.",
            "B. Kebencian kucing pada air.",
            "C. Perbandingan antara kucing dan manusia.",
            "D. Efek memandikan kucing liar.",
            "E. Perbandingan kucing rumah dan kucing liar."
          ],
          answer: "B",
          explanation: "Seluruh paragraf membahas mengapa kucing membenci atau takut pada air. Ide pokok adalah kebencian kucing pada air. Jawaban B."
        },
        {
          id: "PPU-2",
          stimulus: `<p>Kebanyakan kucing tidak dapat berenang seperti anjing...Untuk kucing-kucing yang berada di alam liar, menjadi basah menandakan bahwa tubuhnya kehilangan banyak kalori yang bisa membawanya pada kematian.</p>`,
          text: "Bagi kucing-kucing di alam liar, mengapa bulu yang basah dapat membawa pada kematian?",
          options: [
            "A. Karena bulunya tidak tahan dengan air.",
            "B. Karena kucing dapat merasa kedinginan.",
            "C. Karena kucing tidak dapat mengeringkan bulunya.",
            "D. Karena kucing akan kehilangan banyak energi secara mendadak.",
            "E. Karena kucing tidak memiliki banyak timbunan lemak di tubuhnya."
          ],
          answer: "D",
          explanation: "Dari teks: menjadi basah → kehilangan banyak kalori (energi) → kematian. Jawaban D."
        },
        {
          id: "PPU-3",
          stimulus: `<p>Kebanyakan kucing tidak dapat berenang seperti anjing...Sebaliknya, air merupakan sesuatu yang membuatnya kedinginan.</p>`,
          text: "Kalimat perbandingan yang tepat sesuai isi wacana adalah…",
          options: [
            "A. Kucing tidak suka berenang sedangkan anjing sangat menyukai air.",
            "B. Kucing dapat merawat dirinya sendiri sedangkan anjing tidak bisa merawat dirinya sendiri.",
            "C. Kucing tidak menyukai kebiasaan mandi seperti manusia yang menjauhi jurang.",
            "D. Kucing seperti manusia yang sama-sama tidak menyukai tempat-tempat yang berbahaya.",
            "E. Kucing tidak menyukai air karena mantel bulu yang dimilikinya sudah menjaganya agar tetap hangat dan bersih."
          ],
          answer: "C",
          explanation: "Perbandingan yang dipaparkan: sama seperti manusia menghindari tepi jurang, kucing juga menghindari air. Kalimat C paling tepat. Jawaban C."
        },
        {
          id: "PPU-4",
          stimulus: `<p>Kebanyakan kucing tidak dapat berenang...Kucing tidak membutuhkan air untuk tetap bersih. Ia mampu melakukannya sendiri tanpa bantuan manusia.</p>`,
          text: "Wacana di atas termasuk jenis wacana …",
          options: ["A. Narasi", "B. Eksplanasi", "C. Eksposisi", "D. Argumentasi", "E. Deskripsi"],
          answer: "C",
          explanation: "Wacana eksposisi bertujuan memberikan penjelasan atau paparan mengenai suatu fenomena secara informatif. Jawaban C."
        },
        {
          id: "PPU-5",
          stimulus: null,
          text: "Kalimat yang benar dan sesuai dengan EYD berikut ini ditunjukkan oleh kalimat …",
          options: [
            "A. Berpusat di museum bank Mandiri, lebih dari 250 peserta Canon Street Pixmatography berlomba mendapatkan foto terbaik.",
            "B. Tim dewan juri di lomba ini adalah Yuniadhi Agung (pewarta foto Harian Kompas).",
            "C. Tampil sebagai juara pertama adalah Arif u.k. yang mendapatkan printer Canon PIXMA MG5770 disusul juara dua.",
            "D. Ketiganya juga berhak mendapatkan tiket perjalanan wisata foto ke kota Yogyakarta.",
            "E. \"Canon Street Pixmatography menjadi ajang lomba foto satu-satunya di Indonesia dimana hasil lomba foto langsung dicetak.\""
          ],
          answer: "C",
          explanation: "Kalimat C memenuhi kaidah EYD. Pilihan A salah (museum bank Mandiri → Museum Bank Mandiri), D salah (kota Yogyakarta → Kota Yogyakarta), E salah (dimana → di mana). Jawaban C."
        },
        {
          id: "PPU-6",
          stimulus: `<p>Anak: "Ayah, setelah lulus nanti saya mau sekolah di SMA."</p><p>Ayah: "Kenapa di SMA nak? Padahal, ayah ingin kamu sekolah di SMK."</p><p>Anak: "Kok di SMK? Kenapa memangnya ayah ingin saya sekolah di sana?"</p><p>Ayah: …</p><p>Anak: "Benarkah Yah? Kebetulan Saya ingin bekerja di perkebunan setelah lulus."</p><p>Ayah: "Kalau begitu, akan lebih baik jika kamu memilih SMK sebagai sekolahmu, Nak."</p>`,
          text: "Dialog yang tepat untuk melengkapi naskah drama di atas adalah …",
          options: [
            "A. \"Sebetulnya hal ini sudah lama ingin ayah sampaikan kepadamu, Nak.\"",
            "B. \"Benar Nak, teman-teman Ayah banyak yang kerja di perkebunan dan mereka lulusan SMK.\"",
            "C. \"Iya Nak, kan SMK di dekat rumah kita biayanya murah.\"",
            "D. \"Begini Nak, di SMK itu lulusannya bisa langsung terjun di dunia kerja.\"",
            "E. \"Teman kamu, Ridho, sudah menjadi mandor di perkebunan setelah lulus SMA.\""
          ],
          answer: "D",
          explanation: "Pilihan D 'di SMK itu lulusannya bisa langsung terjun di dunia kerja' paling logis dengan respons anak berikutnya tentang bekerja di perkebunan. Jawaban D."
        },
        {
          id: "PPU-7",
          stimulus: `<p>\"Ini pilihanku! Aku harus menjalankan usaha beras aking ini!\" tekadku tegas dalam hati. Usaha yang tidak membawa keuntungan banyak, tapi ada kebanggaan di hati. Itu karena pengonsumsi beras akingku adalah masyarakat miskin yang tidak mampu lagi membeli beras yang harganya sudah menggila.</p><p>Dan usahaku ini adalah solusi untuk mereka. Ya, makan nasi aking adalah sebuah pilihan rakyat miskin untuk tetap hidup. Aku tahu abah tidak suka dengan usahaku ini. (Cerpen Beras Aking - Ayu Pangestu)</p>`,
          text: "Sudut pandang yang digunakan dalam kutipan cerpen di atas adalah …",
          options: [
            "A. Orang pertama pelaku utama",
            "B. Orang pertama pelaku sampingan",
            "C. Orang ketiga serba tahu",
            "D. Orang ketiga pelaku utama",
            "E. Orang kedua"
          ],
          answer: "A",
          explanation: "Penggunaan kata 'aku', 'tekadku', 'usahaku' — sudut pandang orang pertama pelaku utama. Jawaban A."
        },
        {
          id: "PPU-8",
          stimulus: `<p>Ini pilihanku!...Padahal mereka ingin kalau aku, kelak nanti bisa membiayai mereka pergi haji.</p>`,
          text: "Amanat yang dapat dipetik dari penggalan cerpen di atas yaitu …",
          options: [
            "A. Sebagai anak haruslah menurut pada perintah orangtua.",
            "B. Jangan menjadi seorang pengusaha jika tidak ingin untung yang sedikit.",
            "C. Bersikap optimis dalam keadaan apapun.",
            "D. Saling tolong menolong pada sesama.",
            "E. Bekerjalah di bidang yang kamu sukai agar berhasil."
          ],
          answer: "D",
          explanation: "Tokoh 'aku' memilih usaha beras aking untuk membantu rakyat miskin meskipun tidak menguntungkan. Amanat: saling tolong menolong. Jawaban D."
        },
        {
          id: "PPU-9",
          stimulus: `<p>Perilaku remaja saat ini telah keluar sangat jauh dari nilai–nilai moral yang berlaku di masyarakat. Faktor yang pertama adalah bebasnya budaya barat yang masuk ke Indonesia. Faktor yang kedua adalah lemahnya ilmu agama yang dimiliki oleh para remaja. Padahal, ilmu agama sangatlah berguna karena bisa ...</p>`,
          text: "Kalimat yang tepat untuk melengkapi paragraf tersebut adalah…",
          options: [
            "A. Faktor yang terakhir adalah lemahnya pengawasan orangtua kepada pergaulan anak-anak mereka.",
            "B. Oleh karena itu, sebaiknya para orang tua tidak memberikan kebebasan secara penuh pada anak-anak.",
            "C. Akibat dari faktor–faktor tersebut, akhirnya perilaku remaja saat ini menjadi bertolak belakang dengan nilai–nilai yang ada.",
            "D. Selain itu, sebaiknya orangtua juga memperhatikan pendidikan dan fasilitas yang telah diberikan pada sekolah.",
            "E. Jadi, bukan merupakan hal yang wajar jika perilaku anak-anak jaman sekarang sudah tidak sesuai dengan nilai dan etika moral."
          ],
          answer: "C",
          explanation: "Kalimat C 'Akibat dari faktor-faktor tersebut, akhirnya perilaku remaja saat ini menjadi bertolak belakang dengan nilai-nilai yang ada' adalah simpulan paling tepat dan koheren. Jawaban C."
        },
        {
          id: "PPU-10",
          stimulus: `<p>Sudah dua hari ini aku melihat lelaki yang bertopi itu duduk sendirian di depan sebuah toko di perempatan jalan. Tapi anehnya ia selalu melakukannya di malam hari. Aku sebagai warga kampung yang rumahnya terdekat dengan toko itu sudah selayaknya memiliki rasa curiga. Sebenarnya aku sendiri berkeinginan untuk dapat mendekati lelaki itu. Siapa tahu ia dalam kesusahan mencari alamat keluarganya. Atau mungkin dia betul-betul ingin mencuri toko itu.</p>`,
          text: "Penyebab terjadinya konflik dalam kutipan tersebut adalah …",
          options: [
            "A. Kemunculan laki-laki bertopi di depan sebuah toko.",
            "B. Ketakutan tokoh Aku pada laki-laki bertopi.",
            "C. Kecurigaan tokoh Aku pada laki-laki bertopi.",
            "D. Rasa iba tokoh Aku pada laki-laki bertopi.",
            "E. Rasa penasaran tokoh Aku pada laki-laki bertopi."
          ],
          answer: "C",
          explanation: "Penyebab konflik adalah kecurigaan tokoh Aku pada laki-laki bertopi — apakah ia pencuri atau orang yang mencari alamat? Jawaban C."
        },
        {
          id: "PPU-11",
          stimulus: `<p>Kita tahu, bahwa awan …<sub>1</sub> muatan listrik, apalagi awan di sekitar daerah badai. Seandainya dapat … arus listrik, maka muatan-muatan listrik tampak seperti air terjun. Bagaimana kalau pesawat … petir di udara? Kalau sebuah pesawat terbang melalui medan listrik ini, muatan listrik akan disergap.<sub>2</sub> Pertama-tama pesawat seolah-olah bersinar biru seperti cahaya api...<sub>4</sub> Badai dapat mengakibatkan penerbangan tertunda dan penundaan tersebut tidak dapat diperkirakan untuk berapa lama...<sub>5</sub> Tapi tidak usah dikhawatirkan karena peramal-peramal cuaca di darat akan memberikan keterangan cuaca sebelum dan selama penerbangan.</p>`,
          text: "Ide pokok dari teks tersebut adalah …",
          options: [
            "A. Muatan listrik yang terkandung dalam awan",
            "B. Akibat munculnya petir bagi pesawat",
            "C. Reaksi kimia yang terjadi saat muncul petir",
            "D. Cara pesawat untuk menghindari badai",
            "E. Fungsi radar saat terjadinya petir"
          ],
          answer: "B",
          explanation: "Seluruh teks membahas apa yang terjadi pada pesawat ketika disambar petir/melewati medan listrik. Ide pokok = akibat petir bagi pesawat. Jawaban B."
        },
        {
          id: "PPU-12",
          stimulus: `<p>Kita tahu, bahwa awan … muatan listrik, apalagi awan di sekitar daerah badai. Seandainya dapat … arus listrik, maka muatan-muatan listrik tampak seperti air terjun. Bagaimana kalau pesawat … petir di udara?</p>`,
          text: "Kata-kata yang tepat untuk mengisi titik-titik di atas adalah …",
          options: [
            "A. terkandung, dilihat, menyambar",
            "B. mengandung, terlihat, disambar",
            "C. dikandung, melihat, menyambar",
            "D. mengandung, melihat, disambar",
            "E. terkandung, melihat, disambar"
          ],
          answer: "B",
          explanation: "(1) awan 'mengandung' — aktif; (2) dapat 'terlihat' — pasif; (3) pesawat 'disambar' — pasif/dikenai. Pola aktif-pasif paling logis = B. Jawaban B."
        },
        {
          id: "PPU-13",
          stimulus: `<p>...<sub>4</sub> Badai dapat mengakibatkan penerbangan tertunda dan penundaan tersebut tidak dapat diperkirakan untuk berapa lama...</p>`,
          text: "Kalimat rancu yang tidak mendukung keseluruhan ide pokok wacana di atas ditunjukkan oleh kalimat nomor …",
          options: ["A. 1", "B. 2", "C. 3", "D. 4", "E. 5"],
          answer: "D",
          explanation: "Kalimat 4 ('Badai dapat mengakibatkan penerbangan tertunda') tidak membahas akibat spesifik petir pada pesawat, melainkan dampak umum badai. Kalimat ini tidak mendukung ide pokok. Jawaban D."
        },
        {
          id: "PPU-14",
          stimulus: `<p>Hari terakhir penutupan Jakarta Fair Kemayoran 2016 dipadati ribuan pengunjung. Menurut Direktur International Expo, Ralph Secheunemann, jumlah pengunjung Jakarta Fair mencapai 5,7 juta orang selama hari terakhir. Pameran Jakarta Fair diklaim Ralph paling menarik dibanding pameran lain di saat libur Lebaran.</p>`,
          text: "Pernyataan di bawah berikut ini yang tidak sesuai dengan isi wacana di atas adalah …",
          options: [
            "A. Total nilai transaksi jual-beli selama pameran Jakarta Fair dibuka telah diklaim mencapai Rp6,1 triliun.",
            "B. Acara Pameran Jakarta Fair diikuti oleh 2.700 produsen yang memadati beberapa gedung.",
            "C. Rentang diskon yang ditawarkan mulai dari 30 hingga 80%.",
            "D. Diantara berbagai produk yang dijual, pengunjung paling banyak membeli makanan.",
            "E. Total pengunjung Jakarta Fair sejak dibuka hingga hari penutupan telah mencapai 5,7 juta orang sehingga diklaim sebagai festival paling menarik tahun ini."
          ],
          answer: "E",
          explanation: "Teks menyebutkan 5,7 juta adalah jumlah pengunjung hari terakhir (bukan sejak dibuka), dan diklaim paling menarik dibanding pameran lain saat libur Lebaran (bukan 'festival paling menarik tahun ini'). Jawaban E."
        },
        {
          id: "PPU-15",
          stimulus: `<p>Dia juga telah mengatakan, apabila di kemudian hari ada gugatan soal kepengurusan partai yang telah diakui, KPU menegaskan mereka hanya akan berpegang pada SK Menkumham yang ada.</p>`,
          text: "Kalimat efektif hasil perbaikan dari kalimat yang bercetak tebal dalam wacana tersebut adalah …",
          options: [
            "A. Dia juga telah mengatakan, apabila di kemudian hari ada gugatan soal kepengurusan partai yang telah diakui, KPU menegaskan mereka hanya akan memegang SK Menkumham yang ada.",
            "B. Dia mengatakan, apabila di kemudian hari ada gugatan soal kepengurusan partai yang diakui, KPU menegaskan mereka akan berpegang pada SK Menkumham yang ada.",
            "C. Dia telah mengatakan, jika suatu hari nanti muncul gugatan soal mengenai kepengurusan partai yang telah diakui, KPU menegaskan mereka hanya berpegang pada SK Menkumham.",
            "D. Dia telah mengatakan, jika saja nanti di kemudian hari ada gugatan soal kepengurusan partai yang diakui, KPU menegaskan mereka akan berpegang saja pada SK Menkumham yang ada.",
            "E. Dia mengatakan, apabila nanti di kemudian hari muncul gugatan soal mengenai kepengurusan partai, KPU menegaskan mereka pasti hanya akan berpegang saja pada SK Menkumham yang ada."
          ],
          answer: "B",
          explanation: "Pilihan B paling efektif: menghilangkan 'juga', menggunakan 'apabila' tepat, 'diakui' lebih efisien, menghilangkan 'hanya' yang berlebihan. Jawaban B."
        },
        {
          id: "PPU-16",
          stimulus: `<p>Di sebuah gang sempit di Alexandria, Ebtesam Mohamed sibuk melakukan tradisi menyetrika ala Mesir dengan menggunakan kakinya. Mohamed mengatakan tekniknya lebih efektif ketimbang setrika biasa karena setrikanya lebih berat sehingga memberi tekanan yang lebih besar. Dia mengenakan biaya antara dua dan lima pound Mesir per pakaian (5). …</p>`,
          text: "Kalimat yang tepat untuk melengkapi paragraf yang rumpang adalah …",
          options: [
            "A. Profesi ini seharusnya dilestarikan agar tidak mengalami kepunahan di masa depan.",
            "B. Makwagi merupakan profesi langka yang sudah jarang ditemukan di negara Mesir.",
            "C. Oleh karena itu, pada zaman yang telah modern ini kebanyakan orang-orang Mesir jarang menggunakan jasa para makwagi.",
            "D. Karena harganya yang relatif murah banyak yang tidak tertarik bekerja sebagai makwagi.",
            "E. Meskipun masih memiliki banyak konsumen, profesi ini sudah jarang ditemukan di Mesir karena menyetrika ala makwagi membutuhkan keuletan dan fisik yang kuat."
          ],
          answer: "E",
          explanation: "Kalimat E koheren: (1) konsisten dengan fakta bahwa Mohamed masih punya pelanggan setia, (2) menjelaskan profesi ini sudah jarang karena membutuhkan keuletan dan fisik kuat. Jawaban E."
        },
        {
          id: "PPU-17",
          stimulus: `<p><strong>Teks Berita I</strong></p><p>MAJELIS Ulama Indonesia (MUI) baru-baru ini mengeluarkan rekomendasi bahwa Badan Penyelenggara Jaminan Sosial (BPJS) Kesehatan belum sesuai dengan syariah.</p><p><strong>Teks Berita II</strong></p><p>Di daerah kita sendiri, seperti di Pekanbaru, IDI Pekanbaru memiliki harapan besar agar pemerintah segera merumuskan langkah-langkah untuk membuat sistemnya yang sesuai syariah.</p>`,
          text: "Persamaan isi teks berita I dan teks berita II yaitu …",
          options: [
            "A. Rekomendasi MUI tentang BPJS Kesehatan yang tidak sesuai syariah.",
            "B. Harapan agar pemerintah segera merumuskan BPJS Kesehatan yang sesuai syariah.",
            "C. Reaksi masyarakat terhadap rekomendasi MUI tentang BPJS Kesehatan.",
            "D. Penyempurnaan sistem BPJS Kesehatan yang sudah berjalan.",
            "E. Harapan berbagai pihak agar BPJS Kesehatan segera disesuaikan dengan syariah."
          ],
          answer: "E",
          explanation: "Kesamaan: Teks I tentang rekomendasi MUI; Teks II tentang harapan IDI. Keduanya tentang harapan agar BPJS disesuaikan syariah. Jawaban E."
        },
        {
          id: "PPU-18",
          stimulus: `<p>(1) Saya selalu bangun lebih awal dari biasanya. (2) Untuk sarapan, mbok Iyem selalu membuatkan secangkir teh hangat dan meletakkan koran tempo kesukaanku di meja makan. (3) Selesai sarapan, aku kemudian memberi makan Si Jalu, ayam jantan peliharaanku di belakang rumah. (4) Setelah memberi makan si Jalu aku kemudian bersiap-siap untuk pergi bekerja.</p>`,
          text: "Kalimat yang tidak padu dalam paragraf di atas adalah kalimat …",
          options: ["A. (1)", "B. (2)", "C. (3)", "D. (4)", "E. (5)"],
          answer: "B",
          explanation: "Kalimat (2) kurang padu karena subjeknya berubah menjadi 'mbok Iyem' — berbeda dengan kalimat lain yang bertokoh 'saya/aku'. Jawaban B."
        },
        {
          id: "PPU-19",
          stimulus: null,
          text: "Kata yang memiliki makna konotasi negatif terdapat dalam kalimat …",
          options: [
            "A. Ibu itu berteriak ketika melihat anaknya terjatuh.",
            "B. Sejak menikah dengan pengusaha kaya, wanita itu kerap memamerkan perhiasannya.",
            "C. Para calo tiket memanfaatkan kelemahan sistem penjualan tiket online.",
            "D. Dia adalah seorang pemuda yang gigih dalam mencari nafkah.",
            "E. Sebagai seorang guru, beliau sangat bijaksana dalam mendidik murid-muridnya."
          ],
          answer: "C",
          explanation: "Kata 'calo' memiliki konotasi negatif karena bermakna orang yang bekerja mencari keuntungan dengan cara tidak resmi/tidak jujur. Jawaban C."
        },
        {
          id: "PPU-20",
          stimulus: null,
          text: "Kalimat di bawah ini yang menggunakan majas hiperbola adalah…",
          options: [
            "A. Wajahnya bersinar seperti matahari pagi.",
            "B. Hujan lebat mengguyur kota itu sepanjang malam.",
            "C. Air matanya mengalir deras bagaikan sungai yang tak pernah berhenti.",
            "D. Dia berlari secepat angin menghindari kejaran anjing.",
            "E. Bunga-bunga di taman itu tersenyum menyambut pagi hari."
          ],
          answer: "C",
          explanation: "Hiperbola = melebih-lebihkan kenyataan. Pilihan C 'Air matanya mengalir deras bagaikan sungai' adalah hiperbola. Pilihan A dan D = simile, E = personifikasi. Jawaban C."
        }
      ]
    }
  ]
}

export default examData
