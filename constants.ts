
import { ArtStyle } from './types';

export const ART_STYLES: ArtStyle[] = [
  {
    id: 'renaissance',
    name: 'Renaissance: Keajaiban Humanisme',
    country: 'Italia & Eropa Utara',
    period: 'Abad 14 - 17',
    description: 'Renaissance atau "Kelahiran Kembali" bukan sekadar gerakan seni, melainkan revolusi intelektual yang menempatkan manusia sebagai pusat alam semesta. Berakar di Florence, Italia, para seniman mulai meninggalkan gaya kaku Abad Pertengahan menuju naturalisme yang presisi. Teknik utama yang dikembangkan adalah Perspektif Linear, yang menggunakan matematika untuk menciptakan ilusi kedalaman, serta Sfumato (teknik pengaburan garis) yang dipopulerkan oleh Leonardo da Vinci dalam Mona Lisa. Selain itu, penggunaan cat minyak memungkinkan gradasi warna yang lebih halus dibandingkan teknik tempera sebelumnya. Tokoh seperti Michelangelo menunjukkan kehebatan anatomi manusia melalui patung David, sementara Raphael menghidupkan harmoni klasik dalam lukisan-lukisannya.',
    imageUrl: 'https://images.unsplash.com/photo-1578321272374-338b97c0202e?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'ancient-egypt',
    name: 'Seni Mesir Kuno: Keabadian Simbolis',
    country: 'Mesir',
    period: '3100 SM - 30 SM',
    description: 'Seni Mesir Kuno diciptakan bukan untuk dinikmati oleh orang yang masih hidup, melainkan sebagai sarana bagi jiwa untuk mencapai keabadian di alam baka. Karakteristik utamanya adalah "Aspekisme", di mana bagian tubuh digambarkan dari sudut pandang yang paling jelas: wajah dari samping, namun mata dan bahu dari depan. Penggunaan warna sangat simbolis: biru untuk sungai Nil dan langit, hijau untuk kesuburan, dan emas untuk kedewasaan dewa. Arsitektur monumental seperti Piramida dan Sphinx, serta relief-relief pada dinding makam, menggunakan sistem proporsi yang kaku yang tidak berubah selama ribuan tahun, mencerminkan nilai stabilitas dan keteraturan (Maat) dalam peradaban mereka.',
    imageUrl: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'chinese-ink',
    name: 'Lukisan Tinta Tiongkok: Nafas Alam',
    country: 'Tiongkok',
    period: 'Dinasti Han - Sekarang',
    description: 'Dikenal sebagai "Shuimohua", lukisan tinta Tiongkok adalah manifestasi dari filosofi Taoisme dan Konfusianisme. Seni ini tidak bertujuan meniru realitas secara fotografis, melainkan menangkap "Qi" atau energi kehidupan dari subjeknya. Menggunakan tinta hitam (Sumi) di atas kertas beras atau sutra, seniman sangat menghargai setiap goresan kuas yang tidak boleh diperbaiki. Elemen utama dalam lukisan lanskap adalah "Gunung dan Air" (Shan Shui), di mana ruang kosong (Liubai) dianggap sama pentingnya dengan bagian yang dilukis, melambangkan konsep harmoni dan ketidakterbatasan. Ini adalah perpaduan sempurna antara puisi, kaligrafi, dan seni lukis yang disebut sebagai "Tiga Kesempurnaan".',
    imageUrl: 'https://images.unsplash.com/photo-1615196677587-ecb0a8b68352?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'classical-greece',
    name: 'Yunani Klasik: Idealisme & Rasio',
    country: 'Yunani',
    period: 'Abad 5 SM - 4 SM',
    description: 'Seni Yunani Klasik adalah fondasi dari estetika Barat. Berfokus pada konsep "Kalon" (Keindahan) dan "Arete" (Keunggulan), para seniman Yunani mengejar proporsi tubuh manusia yang sempurna melalui rasio matematika seperti Rasio Emas. Teknik "Contrapposto" dikembangkan untuk memberikan kesan berat badan yang berpindah pada satu kaki, menciptakan pose yang dinamis dan hidup pada patung-patung marmer. Arsitektur seperti Parthenon menggunakan koreksi optik yang rumit untuk memastikan bangunan terlihat lurus sempurna di mata manusia. Seni ini merayakan kejayaan individu, atletisitas, dan dewa-dewa yang digambarkan dengan kemiripan manusia yang ideal.',
    imageUrl: 'https://images.unsplash.com/photo-1515704089429-fd06e6668458?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'mexican-muralism',
    name: 'Muralisme Meksiko: Suara Rakyat',
    country: 'Meksiko',
    period: '1920-an - 1950-an',
    description: 'Muncul setelah Revolusi Meksiko, gerakan ini bertujuan untuk menyatukan negara melalui seni publik yang dapat diakses oleh semua orang, bukan hanya kaum elit di galeri. Dipelopori oleh "Tiga Besar" (Los Tres Grandes): Diego Rivera, José Clemente Orozco, dan David Alfaro Siqueiros. Lukisan dinding ini seringkali berukuran raksasa di bangunan-bangunan pemerintah, menggambarkan sejarah perjuangan rakyat, identitas pribumi, dan kritik sosial terhadap penindasan. Secara visual, muralisme menggabungkan estetika seni pra-Columbus dengan teknik lukisan dinding tradisional Italia (Fresco), menciptakan gaya naratif yang kuat, berwarna-warni, dan penuh muatan politik.',
    imageUrl: 'https://images.unsplash.com/photo-1610473068533-3932791d187b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'islamic-geometry',
    name: 'Geometri Islam: Cerminan Ilahi',
    country: 'Timur Tengah & Andalusia',
    period: 'Abad 8 - Sekarang',
    description: 'Seni Islam sangat dipengaruhi oleh konsep ketauhidan (keesaan Tuhan), yang melarang penggambaran makhluk hidup dalam konteks religius. Sebagai gantinya, para seniman mengembangkan sistem pola geometris yang sangat kompleks dan kaligrafi Arab yang artistik. Pengulangan pola-pola bintang dan poligon melambangkan sifat Tuhan yang tidak terbatas dan kekal. "Arabesque", pola sulur tanaman yang berjalin, menciptakan efek meditasi yang mengarahkan pikiran pada keteraturan alam semesta. Dari Alhambra di Spanyol hingga Masjid Shah di Iran, penggunaan ubin mozaik (Zellij) dan muqarnas (dekorasi sarang lebah) menciptakan ruang arsitektural yang seolah-olah dipenuhi oleh cahaya dan pola spiritual.',
    imageUrl: 'https://images.unsplash.com/photo-1542667528-913ee58b3927?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'wayang-kulit',
    name: 'Wayang Kulit: Filosofi Bayangan',
    country: 'Indonesia',
    period: 'Abad 9 - Sekarang',
    description: 'Wayang Kulit bukan sekadar hiburan, melainkan ritual teologis dan pendidikan moral yang telah berusia lebih dari seribu tahun. Boneka wayang dipahat dari kulit kerbau dengan detail yang sangat halus, di mana setiap lubang tatahan memiliki makna simbolis. Dalang, sebagai pemimpin pertunjukan, memainkan peran sebagai perantara antara dunia nyata dan spiritual. Estetika wayang didasarkan pada prinsip "stilasi", di mana bentuk manusia diubah menjadi simbolik (tangan panjang, hidung runcing) untuk menghindari penggambaran realistik yang dilarang pada masa penyebaran Islam. Bayangan yang jatuh di layar (kelir) melambangkan kefanaan dunia, sementara cahaya lampu (blencong) melambangkan sumber kehidupan ilahi.',
    imageUrl: 'https://images.unsplash.com/photo-1582201942988-13e60e4556ee?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'ukiyo-e',
    name: 'Ukiyo-e: Keindahan Dunia Fana',
    country: 'Jepang',
    period: 'Zaman Edo',
    description: 'Ukiyo-e, yang berarti "Gambar Dunia yang Mengambang", merefleksikan gaya hidup kelas menengah baru di Jepang selama periode Edo yang damai. Teknik utama seni ini adalah cetak blok kayu (woodblock printing) yang memungkinkan produksi massal karya seni berkualitas tinggi. Subjeknya bervariasi dari pemandangan alam (Lanskap), potret aktor Kabuki yang dramatis, hingga keindahan wanita di rumah-rumah teh. Keunikan visualnya terletak pada penggunaan garis luar (outline) yang tegas, tidak adanya bayangan, dan perspektif "burung terbang" (bird\'s eye view). Seniman seperti Hiroshige dan Hokusai mengeksplorasi hubungan manusia dengan alam, yang kemudian sangat menginspirasi para pelukis Modern di Eropa lewat fenomena "Japonisme".',
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'baroque',
    name: 'Barok: Teater Cahaya & Emosi',
    country: 'Eropa Tengah',
    period: 'Abad 17 - 18',
    description: 'Seni Barok adalah seni tentang drama, ketegangan, dan keagungan. Muncul sebagai alat bagi Gereja Katolik untuk menarik kembali umat melalui keindahan yang emosional, gaya ini menggunakan teknik "Chiaroscuro" dan "Tenebrism" (kontras cahaya dan gelap yang ekstrem) untuk menciptakan fokus yang dramatis pada subjek. Komposisi Barok tidak pernah diam; selalu ada gerakan diagonal dan ekspresi wajah yang intens. Dalam arsitektur, gaya ini terlihat pada penggunaan kubah besar, kolom yang melintir, dan dekorasi emas yang melimpah (Rococo). Seniman seperti Caravaggio menghadirkan realisme yang mentah, sementara Bernini mengubah batu marmer menjadi tekstur kulit manusia yang lembut dan emosional.',
    imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'impressionism',
    name: 'Impressionisme: Cahaya yang Bergetar',
    country: 'Prancis',
    period: '1860 - 1880',
    description: 'Impressionisme adalah pemberontakan terhadap tradisi akademik yang kaku. Para seniman seperti Claude Monet meninggalkan studio untuk melukis "En Plein Air" (di udara terbuka) demi menangkap perubahan cahaya matahari setiap menitnya. Mereka tidak menggunakan warna hitam untuk bayangan, melainkan warna komplementer seperti ungu atau biru. Goresan kuas mereka pendek, tebal, dan tidak dicampur, sehingga mata penontonlah yang mencampur warna tersebut dari kejauhan. Aliran ini merayakan momen-momen biasa: piknik di taman, pantulan air di kolam lili, atau keramaian jalanan Paris. Ini adalah langkah pertama menuju seni modern yang lebih mengutamakan persepsi daripada representasi objek.',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'expressionism',
    name: 'Ekspresionisme: Jeritan Jiwa',
    country: 'Jerman',
    period: 'Awal Abad 20',
    description: 'Ekspresionisme adalah tentang "dunia batin". Para seniman Jerman seperti Die Brücke dan Der Blaue Reiter menolak untuk melukis apa yang mereka lihat, melainkan apa yang mereka rasakan. Di tengah ketegangan Perang Dunia I dan urbanisasi yang cepat, seni ini menggunakan distorsi bentuk dan warna-warna yang "salah" (seperti wajah berwarna hijau atau langit berwarna darah) untuk mengekspresikan ketakutan, kesepian, dan protes sosial. Garis-garisnya kasar, tajam, dan penuh energi. Karya ikonik seperti "The Scream" karya Edvard Munch adalah puncak dari gaya ini, di mana seluruh alam seolah-olah bergetar mengikuti kecemasan batin sang subjek.',
    imageUrl: 'https://images.unsplash.com/photo-1579783901586-d88db74b4fe1?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'surrealism',
    name: 'Surrealisme: Logika Mimpi',
    country: 'Prancis & Spanyol',
    period: '1920 - 1940',
    description: 'Surrealisme lahir dari reruntuhan nalar setelah perang, terinspirasi oleh psikoanalisis Sigmund Freud. Tujuannya adalah untuk mengakses pikiran bawah sadar dan membebaskan imajinasi dari belenggu logika. Seniman seperti Salvador Dalí menciptakan lukisan dengan teknik "fotorealistik" namun menggambarkan situasi yang mustahil, seperti jam yang meleleh di gurun. Gaya lainnya adalah "Automatisme", di mana seniman membiarkan tangan bergerak bebas tanpa kendali pikiran sadar. Surrealisme adalah teka-teki visual yang menantang kita untuk mempertanyakan batas antara realitas dan mimpi, menjadikannya salah satu gerakan seni paling berpengaruh dalam budaya populer hingga hari ini.',
    imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'cubism',
    name: 'Kubisme: Perspektif Berlipat',
    country: 'Prancis',
    period: '1907 - 1914',
    description: 'Dipelopori oleh Pablo Picasso dan Georges Braque, Kubisme menghancurkan konsep perspektif tunggal yang telah ada sejak Renaissance. Aliran ini memandang objek dari berbagai sudut pandang sekaligus, memecah objek tersebut ke dalam bentuk geometris esensial (kubus, kerucut, bola), dan menyusunnya kembali dalam bidang datar. Ini adalah cara baru untuk menggambarkan realitas dalam dunia modern yang semakin kompleks. Kubisme Analitik memfokuskan pada struktur dan fragmentasi, sementara Kubisme Sintetik mulai menggunakan teknik kolase dengan memasukkan potongan koran atau kain ke dalam lukisan. Aliran ini adalah awal dari abstraksi total dalam seni rupa modern.',
    imageUrl: 'https://images.unsplash.com/photo-1576769267415-9642010aa962?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'pop-art',
    name: 'Pop Art: Ikon Komoditas',
    country: 'Amerika Serikat & Inggris',
    period: '1950 - 1970',
    description: 'Pop Art adalah seni yang merayakan budaya konsumen massal. Dengan mengambil objek sehari-hari seperti kaleng sup, komik, dan ikon selebriti (seperti Marilyn Monroe), seniman seperti Andy Warhol menantang definisi seni yang "tinggi" dan "eksklusif". Menggunakan teknik industri seperti sablon (silkscreen), Pop Art menghilangkan jejak tangan seniman dan menciptakan karya yang terlihat seperti produk pabrik. Lichtenstein membawa estetika komik dengan titik-titik "Ben-Day" ke dalam kanvas raksasa. Ini adalah komentar kritis sekaligus perayaan atas kapitalisme, media massa, dan gaya hidup modern yang serba cepat dan instan.',
    imageUrl: 'https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'art-nouveau',
    name: 'Art Nouveau: Pesona Garis Organik',
    country: 'Eropa & AS',
    period: '1890 - 1910',
    description: 'Art Nouveau adalah upaya untuk menciptakan gaya seni baru yang benar-benar modern tanpa harus meniru masa lalu. Gaya ini sangat terinspirasi oleh bentuk-bentuk alami seperti sulur tanaman, bunga, dan rambut wanita yang melambai. Ciri khasnya adalah garis melengkung yang elegan dan dinamis yang disebut "Whiplash Line". Gerakan ini bersifat total, merambah dari lukisan poster, perhiasan, furnitur, hingga arsitektur besi dan kaca. Seniman seperti Alphonse Mucha menciptakan citra wanita yang mistis dan dekoratif, sementara Gustav Klimt menggabungkan pola mosaik emas yang rumit. Art Nouveau melambangkan optimisme dan keindahan sebelum dunia memasuki era industri yang kaku.',
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80'
  }
];
