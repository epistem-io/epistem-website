import {
  A,
  Address,
  P,
  PRIVACY_PATH,
  SectionHeading,
  Ul,
} from "@/components/legal/legal-layout";

// Indonesian text of the Terms of Service.
// DRAFT translation of content.en.tsx, not yet reviewed by the Epistem team or
// by a lawyer. Paragraph for paragraph the same as the English file: when the
// English text changes, change the matching paragraph here.

// Section titles, in order. The headings in the text and the table of contents
// are both built from this list.
export const SECTIONS = [
  "Informasi Umum",
  "Konten dan Data Anda",
  "Konten dan Layanan Pihak Ketiga",
  "Kekayaan Intelektual",
  "Penggunaan yang Dapat Diterima dan Pengakhiran",
  "Penafian",
  "Lain-lain",
  "Kontak",
] as const;

function H3({ n }: { n: number }) {
  return <SectionHeading n={n} title={SECTIONS[n - 1]} />;
}

export function Body() {
  return (
    <>
      <P>
        Selamat datang di situs web Epistem. Ketentuan Layanan ini
        (“Ketentuan”) mengatur akses dan penggunaan Anda (“Anda”) atas
        situs web, aplikasi, dan layanan terkait Epistem (Evolving
        Participatory Information System for Nature-based Climate
        Solutions), termasuk Luma (Land Use Mapping for All) dan Rona
        (Repository for Open-source laNd use Analysis) (secara
        bersama-sama disebut “Layanan”), yang tersedia di{" "}
        <A href="https://epistem.io">epistem.io</A>. Dengan membuat akun
        atau menggunakan Layanan dengan cara lain, Anda setuju untuk
        terikat oleh Ketentuan ini dan oleh{" "}
        <A href={PRIVACY_PATH}>Kebijakan Privasi</A> kami, yang menjadi
        bagian dari Ketentuan ini melalui rujukan.
      </P>

      <H3 n={1} />
      <P>
        Epistem dikembangkan dan dioperasikan oleh International
        Institute for Applied Systems Analysis (IIASA), Schlossplatz 1,
        A-2361 Laxenburg, Austria (“IIASA” atau “kami”), yang bertindak
        sebagai entitas koordinator konsorsium Epistem (“Konsorsium”),
        yaitu kerja sama antara organisasi-organisasi independen berikut
        (“Anggota Konsorsium”):
      </P>
      <Ul>
        <li>
          IIASA — International Institute for Applied Systems Analysis,
          Laxenburg, Austria — Pemimpin / Entitas Koordinator
        </li>
        <li>
          Landscape Alliance —{" "}
          <A href="http://www.landscapealliance.org">
            http://www.landscapealliance.org
          </A>{" "}
          — Mitra
        </li>
        <li>
          World Resources Institute Indonesia (WRI Indonesia) —{" "}
          <A href="https://wri-indonesia.org">
            https://wri-indonesia.org
          </A>{" "}
          — Mitra
        </li>
      </Ul>
      <P>
        Anggota Konsorsium selain IIASA menyumbangkan data,
        infrastruktur, metode ilmiah, atau tata kelola untuk Layanan
        berdasarkan perjanjian konsorsium tersendiri, tetapi mereka
        sendiri bukan pihak dalam Ketentuan ini dan tidak mengendalikan
        Layanan secara mandiri. Rujukan kepada “kami” dalam Ketentuan ini
        berarti IIASA saja, yang bertindak atas nama Konsorsium, kecuali
        dinyatakan lain.
      </P>

      <H3 n={2} />
      <P>
        Setiap berkas (“Konten”) yang Anda unggah ke Layanan tetap
        menjadi milik Anda. Dengan mengirimkan Konten, Anda memberikan
        kepada Konsorsium lisensi yang berlaku di seluruh dunia dan bebas
        royalti untuk menyimpan, memproses, dan menggunakannya
        semata-mata untuk menghasilkan keluaran yang Anda minta serta
        untuk mengoperasikan, mengamankan, dan meningkatkan Layanan dan,
        apabila Anda memilih untuk menjadikannya publik, untuk
        menampilkannya kepada pengguna lain. Anda bertanggung jawab
        sepenuhnya atas keakuratan, legalitas, dan status hak dari apa
        pun yang Anda kirimkan.
      </P>

      <H3 n={3} />
      <P>
        Layanan bergantung pada infrastruktur penginderaan jauh terbuka
        serta situs atau sumber daya pihak ketiga, termasuk Google Earth
        Engine, yang penggunaannya tunduk pada{" "}
        <A href="https://earthengine.google.com/terms/">
          Ketentuan Layanan Google Earth Engine
        </A>
        . Setiap dataset yang mendasarinya memiliki lisensi dan
        pembatasannya sendiri; Anda bertanggung jawab untuk meninjau
        metadata pada tingkat dataset dan mematuhi lisensi tersebut
        sebelum mendistribusikan ulang atau memublikasikan keluaran
        turunan.
      </P>
      <P>
        Saat menggunakan Layanan, Anda mungkin menjumpai kiriman pengguna
        dan konten pihak ketiga lainnya (“konten non-Konsorsium”) yang
        tunduk pada syarat dan ketentuannya masing-masing, dan sebagian
        konten tersebut mungkin tidak akurat, menyinggung, tidak senonoh,
        atau tidak pantas dalam hal lain. Kami tidak mendukung konten
        non-Konsorsium apa pun. Dalam keadaan apa pun IIASA tidak
        bertanggung jawab atas atau sehubungan dengan konten
        non-Konsorsium, termasuk atas ketidakakuratan, kesalahan, atau
        kelalaian dalam konten non-Konsorsium apa pun, pelanggaran
        kekayaan intelektual apa pun terkait konten non-Konsorsium apa
        pun, atau atas kerugian atau kerusakan dalam bentuk apa pun yang
        timbul akibat penggunaan konten non-Konsorsium apa pun.
      </P>

      <H3 n={4} />
      <P>
        Kecuali dinyatakan secara tegas dalam Ketentuan ini, Ketentuan
        ini tidak memberikan kepada salah satu pihak hak apa pun, baik
        tersirat maupun lainnya, atas konten atau kekayaan intelektual
        pihak lainnya. Di antara para pihak, Anda memiliki seluruh hak
        kekayaan intelektual atas Konten Anda (lihat Konten dan Data
        Anda, di atas), dan Konsorsium memiliki seluruh hak kekayaan
        intelektual atas Layanan, termasuk perangkat lunak dan desain
        yang mendasarinya.
      </P>

      <H3 n={5} />
      <P>
        Jangan menyalahgunakan Layanan atau mengirimkan konten yang
        melanggar hukum atau melanggar hak pihak lain. Kami dapat
        menangguhkan atau mengakhiri akses atas pelanggaran Ketentuan
        ini; Anda dapat berhenti menggunakan Layanan dan meminta
        penghapusan akun kapan saja.
      </P>

      <H3 n={6} />
      <P>
        Layanan serta seluruh data, peta, dan penilaian disediakan
        “sebagaimana adanya” tanpa jaminan apa pun, baik tersurat maupun
        tersirat, termasuk jaminan atas keakuratan, kesesuaian untuk
        tujuan tertentu, atau tidak adanya pelanggaran hak. Keluaran peta
        merupakan alat pendukung keputusan dan tidak menggantikan
        verifikasi lapangan atau survei resmi yang berkekuatan hukum.
        Baik Epistem maupun Konsorsium tidak memberikan jaminan bahwa
        Layanan akan bebas dari kesalahan, atau bahwa akses ke Layanan
        akan berkelanjutan atau tanpa gangguan. Anda memahami bahwa Anda
        mengunduh dari, atau dengan cara lain memperoleh konten atau
        layanan melalui, Layanan atas kebijaksanaan dan risiko Anda
        sendiri.
      </P>

      <H3 n={7} />
      <P>
        Ketentuan ini diatur oleh hukum Austria, tanpa memperhatikan
        prinsip-prinsip pertentangan hukum, dan sengketa tunduk pada
        pengadilan yang berwenang di Austria, kecuali apabila hukum
        perlindungan konsumen yang bersifat memaksa di negara tempat
        tinggal Anda mensyaratkan lain.
      </P>
      <P>
        Kami dapat memperbarui Ketentuan ini dari waktu ke waktu.
        Perubahan material akan diberitahukan melalui Layanan atau
        melalui email sebelum mulai berlaku. Penggunaan yang berlanjut
        setelah tanggal berlaku merupakan penerimaan atas perubahan
        tersebut.
      </P>

      <H3 n={8} />
      <P>
        Jika Anda memiliki pertanyaan tentang Ketentuan Layanan kami,
        jangan ragu untuk menghubungi kami di{" "}
        <A href="mailto:contact@epistem.io">contact@epistem.io</A>.
      </P>
      <Address />
    </>
  );
}
