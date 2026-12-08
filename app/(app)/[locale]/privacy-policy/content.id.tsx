import {
  A,
  Address,
  P,
  TERMS_PATH,
  SectionHeading,
  Ul,
  sectionId,
} from "@/components/legal/legal-layout";

// Indonesian text of the Privacy Policy.
// DRAFT translation of content.en.tsx, not yet reviewed by the Epistem team or
// by a lawyer. Paragraph for paragraph the same as the English file: when the
// English text changes, change the matching paragraph here.

// Section titles, in order. The headings in the text and the table of contents
// are both built from this list.
export const SECTIONS = [
  "Siapa yang Mengendalikan Data Anda",
  "Ruang Lingkup",
  "Jenis Informasi yang Kami Kumpulkan",
  "Cookie",
  "Cara Kami Menggunakan Data Anda",
  "Pengungkapan Informasi",
  "Transfer Internasional",
  "Retensi Data",
  "Usia Legal",
  "Hak-Hak Anda",
  "Perubahan atas Kebijakan Ini",
  "Kontak",
] as const;

function H3({ n }: { n: number }) {
  return <SectionHeading n={n} title={SECTIONS[n - 1]} />;
}

export function Body() {
  return (
    <>
      <H3 n={1} />
      <P>
        Untuk keperluan pelindungan data, pengendali data pribadi Anda
        adalah IIASA (Schlossplatz 1, A-2361 Laxenburg, Austria)
        (“kami”), yang bertindak sebagai entitas koordinator konsorsium
        Epistem sebagaimana dijelaskan dalam{" "}
        <A href={`${TERMS_PATH}#${sectionId(1)}`}>
          Bagian Kesatu, Informasi Umum
        </A>
        . Anda dapat menghubungi narahubung Pelindungan Data kami di{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>
        .
      </P>
      <P>
        Landscape Alliance dan WRI Indonesia bukan pengendali bersama
        atas data Anda berdasarkan Pasal 26 GDPR. Bergantung pada
        kegiatannya, mereka bertindak sebagai prosesor kami — berdasarkan
        instruksi kami dan perjanjian pemrosesan data — ketika mendukung
        validasi ilmiah, pelaksanaan di tingkat lokal, atau pelaporan
        kepada pemberi dana (lihat Bagian 6, Pengungkapan Informasi);
        atau, hanya terkait dataset terbuka terpisah yang mereka
        terbitkan sendiri di luar Layanan, sebagai pengendali independen
        berdasarkan ketentuan privasi mereka sendiri.
      </P>

      <H3 n={2} />
      <P>
        Kebijakan ini menjelaskan data pribadi apa yang kami kumpulkan
        melalui Layanan yang dijelaskan dalam{" "}
        <A href={TERMS_PATH}>Bagian Kesatu</A>, mengapa kami
        mengumpulkannya, dan hak Anda atas data tersebut. Kebijakan ini
        berlaku di mana pun Anda mengakses Layanan.
      </P>

      <H3 n={3} />
      <P>
        Kami mengumpulkan: (a) detail akun yang Anda berikan (nama,
        email, organisasi, negara); (b) data pemetaan yang Anda unggah
        atau buat (titik latih, poligon, berkas); (c) data pengamatan
        yang Anda kirimkan, termasuk foto, catatan, dan geolokasi; dan
        (d) data teknis dasar (alamat IP, jenis peramban/perangkat, dan
        cookie) yang dikumpulkan secara otomatis saat Anda menggunakan
        Layanan.
      </P>
      <P>
        Data pengamatan yang Anda kirimkan melalui Layanan dapat secara
        tidak sengaja memuat gambar atau detail individu yang dapat
        dikenali, pelat nomor kendaraan, atau detail sensitif serupa.
        Kami tidak dengan sengaja mengumpulkan data pribadi kategori
        khusus (seperti data kesehatan, biometrik, atau data sensitif
        serupa) melalui Layanan. Mohon hindari menyertakan orang yang
        dapat dikenali, pelat nomor, atau detail pribadi sensitif lainnya
        dalam pengamatan Anda; jika data semacam itu dikirimkan, kami
        akan menghapusnya atas permintaan.
      </P>

      <H3 n={4} />
      <P>
        Kami menggunakan cookie yang benar-benar diperlukan (misalnya,
        untuk menjaga Anda tetap masuk dan menjaga keamanan Layanan);
        cookie ini tidak memerlukan persetujuan karena sangat penting
        untuk mengoperasikan Layanan. Apabila kami menggunakan cookie
        analitik opsional untuk memahami cara Layanan digunakan, kami
        melakukannya hanya dengan persetujuan Anda, yang dapat Anda tarik
        kapan saja melalui pengaturan peramban atau cookie Anda. Cookie
        analitik, apabila digunakan, disimpan hingga dua tahun sejak
        kunjungan terakhir Anda (bawaan Google Analytics). Lihat daftar
        di bawah ini untuk keterangan lebih lanjut.
      </P>
      <Ul>
        <li>
          Preferensi bahasa (NEXT_LOCALE): benar-benar diperlukan.
          Mengingat bahasa yang Anda pilih di epistem.io; cookie sesi
          yang dihapus ketika Anda menutup peramban.
        </li>
        <li>
          Analitik (Google Analytics: _ga dan {"_ga_<ID>"}): opsional.
          Mengukur cara situs web digunakan; disimpan hingga dua tahun
          sejak kunjungan terakhir Anda.
        </li>
        <li>
          Masuk (sign-in) dan pekerjaan tersimpan: Luma menjaga Anda
          tetap masuk melalui penyimpanan sesi (session storage) peramban
          Anda, bukan melalui cookie; penyimpanan ini dikosongkan ketika
          Anda menutup tab, dan token masuk kedaluwarsa setelah 24 jam.
          Luma juga menyimpan pekerjaan Anda yang sedang berlangsung di
          penyimpanan lokal (local storage) peramban Anda, dan pekerjaan
          itu tetap tersimpan di sana sampai dikosongkan.
        </li>
        <li>
          Perlindungan dari spam: formulir kontak menggunakan Google
          reCAPTCHA, dan Google dapat memasang cookie-nya sendiri untuk
          tujuan ini berdasarkan kebijakan privasi Google.
        </li>
      </Ul>

      <H3 n={5} />
      <Ul>
        <li>
          Menyediakan Layanan, menghasilkan keluaran Anda, dan
          mengoperasikan akun Anda — Pasal 6(1)(b) GDPR (pelaksanaan
          kontrak kami dengan Anda).
        </li>
        <li>
          Menjaga keamanan platform dan mencegah akses tanpa izin,
          penipuan, atau penyalahgunaan — Pasal 6(1)(f) GDPR (kepentingan
          sah kami dalam menjaga keamanan Layanan).
        </li>
        <li>
          Mendeteksi, menyelidiki, dan menyelesaikan masalah teknis
          (pencatatan log dan pemecahan masalah) — Pasal 6(1)(f) GDPR
          (kepentingan sah kami dalam pengoperasian yang andal).
        </li>
        <li>
          Meningkatkan fungsionalitas, kinerja, dan kemudahan penggunaan
          Layanan berdasarkan interaksi dan masukan pengguna — Pasal
          6(1)(f) GDPR (kepentingan sah kami dalam meningkatkan
          platform).
        </li>
        <li>
          Memastikan kualitas ilmiah, akurasi, dan keandalan keluaran
          pemetaan — Pasal 6(1)(f) GDPR (kepentingan sah kami dalam
          validasi ilmiah dan penjaminan mutu).
        </li>
        <li>
          Menanggapi pertanyaan Anda dan memberikan dukungan — Pasal
          6(1)(b) GDPR.
        </li>
        <li>
          Dengan persetujuan eksplisit Anda (opt-in), mengirimkan buletin
          atau kabar terbaru penelitian — Pasal 6(1)(a) GDPR. Anda dapat
          menarik persetujuan ini kapan saja dengan menggunakan tautan
          “berhenti berlangganan” (unsubscribe) di setiap komunikasi atau
          dengan menghubungi kami.
        </li>
        <li>
          Menyusun pelaporan agregat yang dianonimkan mengenai penggunaan
          Layanan, yang tidak melibatkan data pribadi yang dapat
          diidentifikasi.
        </li>
      </Ul>

      <H3 n={6} />
      <P>
        Landscape Alliance dan WRI Indonesia dapat memproses data atas
        nama kami berdasarkan perjanjian pemrosesan data yang sesuai
        dengan Pasal 28 GDPR dan Ketentuan ini, terbatas pada apa yang
        diperlukan untuk peran mereka (misalnya validasi ilmiah, dukungan
        pelaksanaan di tingkat lokal, pelaporan kepada pemberi dana).
      </P>
      <P>
        Kami menggunakan infrastruktur komputasi dan hosting pihak
        ketiga, termasuk Google Earth Engine, untuk menjalankan
        klasifikasi dan analisis. Apabila penyedia ini memproses data
        pribadi atas nama kami, mereka melakukannya berdasarkan
        perjanjian pemrosesan data kontraktual yang sesuai dengan Pasal
        28 GDPR dan instruksi kami — bukan semata-mata berdasarkan
        ketentuan umum mereka sendiri.
      </P>
      <P>
        Kategori penerima data pribadi Anda meliputi: penyedia
        infrastruktur dan hosting (misalnya Google Cloud / Google Earth
        Engine); penyedia autentikasi; penyedia layanan email dan
        komunikasi; serta mitra konsorsium yang dijelaskan di atas.
      </P>
      <P>
        Kami dapat mengungkapkan data apabila diwajibkan oleh hukum,
        untuk melindungi hak, keselamatan, atau properti Konsorsium atau
        pihak lain, atau sehubungan dengan reorganisasi atau pengalihan
        Layanan yang dilakukan dengan iktikad baik (dalam hal ini kami
        akan memberi tahu Anda).
      </P>
      <P>Kami tidak menjual data pribadi Anda.</P>

      <H3 n={7} />
      <P>
        Karena IIASA (Austria), Landscape Alliance (Indonesia), WRI
        Indonesia (Indonesia), dan penyedia infrastruktur beroperasi di
        beberapa negara, data Anda dapat ditransfer ke luar negara tempat
        tinggal Anda, termasuk ke negara-negara dengan standar
        pelindungan data yang berbeda.
      </P>
      <P>
        Untuk transfer dari Wilayah Ekonomi Eropa (EEA) ke negara-negara
        yang belum diakui oleh Komisi Eropa sebagai negara yang
        memberikan tingkat pelindungan data yang memadai — termasuk
        Indonesia — kami mengandalkan Klausul Kontrak Standar (Standard
        Contractual Clauses/SCC) yang disetujui oleh Komisi Eropa sebagai
        pengaman transfer data kami. Apabila negara penerima memperoleh
        keputusan kecukupan (adequacy decision) dari Uni Eropa, kami
        mengandalkan keputusan tersebut.
      </P>

      <H3 n={8} />
      <P>
        Kami menyimpan data pribadi hanya selama diperlukan untuk tujuan
        yang dijelaskan dalam Kebijakan ini:
      </P>
      <Ul>
        <li>
          Catatan akun: disimpan selama akun Anda aktif. Akun tidak
          ditutup atau dihapus secara otomatis dan saat ini tidak ada
          jangka waktu retensi tetap yang berlaku; catatan akun Anda dan
          proyek yang tersimpan di dalamnya disimpan sampai Anda meminta
          kami menghapusnya (lihat Bagian 10, Hak-Hak Anda).
        </li>
        <li>
          Komunikasi dukungan: pesan yang dikirim melalui formulir kontak
          disimpan dan diteruskan melalui email kepada tim Epistem. Saat
          ini tidak ada jangka waktu retensi tetap yang berlaku; pesan
          disimpan sampai Anda meminta kami menghapusnya.
        </li>
        <li>
          Data teknis dan log: log kesalahan aplikasi disimpan tanpa
          jangka waktu retensi tetap, karena saat ini tidak ada
          penghapusan otomatis yang berlaku. Log server disimpan selama
          jangka waktu retensi log pada platform hosting kami.
        </li>
      </Ul>
      <P>
        Ketika Anda meminta kami menghapus data Anda, data tersebut
        dihapus atau dianonimkan sepenuhnya.
      </P>

      <H3 n={9} />
      <P>
        Tidak ada batasan usia untuk penggunaan Layanan. Layanan tidak
        ditujukan secara khusus kepada anak-anak, dan kami tidak
        memverifikasi usia pengguna saat pendaftaran. Apabila seorang
        anak yang berusia di bawah usia untuk dapat memberikan
        persetujuan secara mandiri atas layanan masyarakat informasi
        berdasarkan hukum yang berlaku (16 tahun berdasarkan GDPR,
        kecuali usia yang lebih rendah namun tidak di bawah 13 tahun
        berlaku di negara Anda) menggunakan Layanan, kami memproses data
        pribadinya hanya dengan persetujuan orang tua atau wali yang sah,
        sesuai dengan Pasal 8 GDPR. Jika Anda meyakini bahwa seorang anak
        telah memberikan data pribadi kepada kami tanpa persetujuan yang
        semestinya, silakan hubungi kami di{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>{" "}
        agar kami dapat menindaklanjutinya.
      </P>

      <H3 n={10} />
      <P>
        Bergantung pada hukum pelindungan data yang berlaku atas kegiatan
        pemrosesan yang bersangkutan, Anda mungkin berhak untuk:
        mengakses, memperbaiki, menghapus, membatasi, atau mengajukan
        keberatan atas pemrosesan data pribadi Anda; menerima salinan
        data Anda dalam format yang dapat dipindahkan; menarik
        persetujuan kapan saja apabila pemrosesan didasarkan pada
        persetujuan, tanpa memengaruhi keabsahan pemrosesan sebelum
        penarikan; mengajukan keberatan atas pemasaran langsung; dan,
        apabila berlaku, tidak dikenai keputusan yang semata-mata
        didasarkan pada pemrosesan otomatis, termasuk pemrofilan, yang
        menimbulkan akibat hukum atau akibat signifikan serupa bagi
        Anda.
      </P>
      <P>
        Anda juga berhak mengajukan pengaduan kepada otoritas pengawas.
        Karena IIASA berkedudukan di Austria, otoritas pengawas kami yang
        berwenang adalah Otoritas Pelindungan Data Austria (Austrian Data
        Protection Authority), Barichgasse 40-42, 1030 Vienna, Austria
        (telepon: +43 1 52 152-0, email:{" "}
        <A href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</A>).
      </P>
      <P>
        Untuk menggunakan hak-hak ini, hubungi narahubung Pelindungan
        Data kami di{" "}
        <A href="mailto:dataprotection@iiasa.ac.at">
          dataprotection@iiasa.ac.at
        </A>
        . Kami akan menanggapi dalam jangka waktu yang disyaratkan oleh
        hukum yang berlaku (umumnya dalam waktu satu bulan berdasarkan
        GDPR).
      </P>

      <H3 n={11} />
      <P>
        Kami dapat memperbarui Kebijakan ini dari waktu ke waktu.
        Perubahan material akan diberitahukan melalui Layanan atau
        melalui email sebelum mulai berlaku. Tanggal versi terkini
        tercantum di bagian atas dokumen ini (“Terakhir direvisi”).
      </P>

      <H3 n={12} />
      <P>
        Jika Anda memiliki pertanyaan tentang Kebijakan Privasi kami,
        jangan ragu untuk menghubungi kami di{" "}
        <A href="mailto:contact@epistem.io">contact@epistem.io</A>.
      </P>
      <Address />
    </>
  );
}
