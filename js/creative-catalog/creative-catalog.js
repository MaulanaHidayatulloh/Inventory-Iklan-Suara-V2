// Creative Catalog: daftar konten diambil dari creativedesign.html.
(() => {
  const CREATIVE_BUCKET_URL = ".";
  const CREATIVE_ITEMS = {
    quiz: [
      { path: "quiz/Kuis_MBTI_20_Januari_2026.html" },
      {
        path: "quiz/Kuis_Seberapa_Kenal_Kamu_dengan_Karakter_Kim_Seon_ho_20_Januari_2026.html",
      },
      { path: "quiz/Kuis_Usia_Kulit_Lebih_Muda_Atau_Lebih_Tua.html" },
      {
        path: "quiz/Kuis_menu_kopi_mana_yang_kamu_banget_20_jan_2026.html",
      },
      { path: "quiz/Kuis_redflag_greenflag_yellowflag_beigeflag.html" },
      { path: "quiz/My_K-Drama_Soulmate2_26Januari2026.html" },
      { path: "quiz/cek-tingkat-stresmu.html" },
      { path: "quiz/data-penjualan-mobil-2022-2025.html" },
      { path: "quiz/herdman.html", statKey: "polling_john_herdman" },
      { path: "quiz/kuis-andai-jadi-menteri.html" },
      { path: "quiz/kuis-apa-kabar-kamu-hari-ini.html" },
      { path: "quiz/kuis-apakah-kamu-terjebak-mental-miskin.html" },
      { path: "quiz/kuis-bojan-hodak.html" },
      { path: "quiz/kuis-cek-chemistry.html" },
      { path: "quiz/kuis-cek-life-path.html" },
      { path: "quiz/kuis-detektif.html" },
      { path: "quiz/kuis-fans-lisa-blackpink.html" },
      { path: "quiz/kuis-film-indonesia-yang-kamu-banget.html" },
      { path: "quiz/kuis-game-of-thrones.html" },
      { path: "quiz/kuis-ganti-pekerjaan.html" },
      { path: "quiz/kuis-gaya-hidup-cocok-dengan-isi-dompet.html" },
      { path: "quiz/kuis-genre-musik-hidupmu.html" },
      { path: "quiz/kuis-geografi-indonesia.html" },
      { path: "quiz/kuis-gta-6.html" },
      { path: "quiz/kuis-hp-sesuai-thr.html" },
      { path: "quiz/kuis-iphone-yang-layak-dibeli-sesuai-gaji.html" },
      { path: "quiz/kuis-ivar-jenner.html" },
      { path: "quiz/kuis-jay-idzes.html" },
      { path: "quiz/kuis-john-herdman.html" },
      { path: "quiz/kuis-jokes-bapak-bapak.html" },
      {
        path: "quiz/kuis-kalau-hidupmu-diangkat-ke-layar-lebar-genre-film-apa-yang-cocok.html",
      },
      { path: "quiz/kuis-kamu-beneran-orang-solo-apa-bukan.html" },
      {
        path: "quiz/kuis-kamu-ekstrovert-introvert-ambivert-atau-otrovert.html",
      },
      {
        path: "quiz/kuis-kamu-masuk-ke-dunia-disney-tanpa-google-bisakah-selamat.html",
      },
      {
        path: "quiz/kuis-kamu-spongebob-patrick-squidward-mr-krabs-atau-plankton.html",
      },
      {
        path: "quiz/kuis-kamu-tipe-wanita-alpha-sigma-beta-delta-gamma-atau-omega.html",
      },
      {
        path: "quiz/kuis-kepribadian-kamu-mirip-kue-lebaran-apa-sih.html",
      },
      { path: "quiz/kuis-kepribadian-mobil.html" },
      { path: "quiz/kuis-kepribadian-tokoh-bersejarah.html" },
      { path: "quiz/kuis-kesehatan-ginjal.html" },
      { path: "quiz/kuis-layvin-kurzawa.html" },
      { path: "quiz/kuis-love-language.html" },
      { path: "quiz/kuis-maarten-paes.html" },
      { path: "quiz/kuis-mauro-zijlstra-gabung-persija-jakarta.html" },
      { path: "quiz/kuis-mauro-zijlstra.html" },
      {
        path: "quiz/kuis-mental-health-check-in-kamu-lagi-di-fase-apa.html",
      },
      { path: "quiz/kuis-merk-hp-sesuai-kepribadian.html" },
      { path: "quiz/kuis-mie.html" },
      { path: "quiz/kuis-motor-apa-yang-cocok-berdasarkan-zodiak.html" },
      { path: "quiz/kuis-motor.html" },
      { path: "quiz/kuis-nicholas-mjosund.html" },
      {
        path: "quiz/kuis-otak-kanan-vs-otak-kiri-kamu-tim-kreatif-atau-logis.html",
      },
      {
        path: "quiz/kuis-pilih-satu-warna-ternyata-ini-kepribadianmu-menurut-psikologi.html",
      },
      { path: "quiz/kuis-ragnar-oratmangoen.html" },
      { path: "quiz/kuis-ramalan-nasib-di-tahun-kuda-api-2026.html" },
      { path: "quiz/kuis-seberapa-jawa-kamu.html" },
      {
        path: "quiz/kuis-seberapa-kenal-kamu-dengan-gibran-rakabuming-raka.html",
      },
      { path: "quiz/kuis-seberapa-orang-jogja-dirimu.html" },
      {
        path: "quiz/kuis-seberapa-satu-frekuensi-selera-musikmu-dengan-pasangan.html",
      },
      { path: "quiz/kuis-seberapa-sehat-jam-tidur-saat-puasa.html" },
      { path: "quiz/kuis-shayne-pattynama.html" },
      { path: "quiz/kuis-siapakah-dirimu-sebenarnya.html" },
      { path: "quiz/kuis-skincare.html" },
      { path: "quiz/kuis-spongebob.html" },
      { path: "quiz/kuis-takjil-buka-puasa.html" },
      { path: "quiz/kuis-tebak-logo-barang-branded.html" },
      { path: "quiz/kuis-tebak-logo-luxury-brand.html" },
      { path: "quiz/kuis-thr.html" },
      { path: "quiz/kuis-tipe-traveler.html" },
      {
        path: "quiz/kuis-tka-matematika-aljabar-kelas-9-smp.html",
        statKey: "SimulasiTKASMPMatematikaAljabar",
      },
      { path: "quiz/kuis-valentine-cortis.html" },
      { path: "quiz/kuis_destinasi_liburan_21_Januari_2026.html" },
      { path: "quiz/kuis_film_makoto_shinkai_21_1_2026.html" },
      { path: "quiz/kuis_imlek_redaksi_dany_barongsai2.html" },
      { path: "quiz/kuis_isra_miraj_14januari2026.html" },
      {
        path: "quiz/kuis_kepribadian_mobil_apa_yang_cocok_14januari2026.html",
      },
      { path: "quiz/kuis_sepatu_20_01_2026.html" },
      { path: "quiz/kuis_superhero_soulmate_21Jan2026.html" },
      { path: "quiz/kuis_tablet_22_1_2026.html" },
      { path: "quiz/kuis_zodiak_jodoh_19Januari2026.html" },
      { path: "quiz/mood_quiz.html" },
      {
        path: "quiz/peta-markas-militer-amerika-serikat-di-timur-tengah.html",
      },
      {
        path: "quiz/polling_mens_rea_pandji.html",
        statKey: "mens_rea_pandji",
      },
      { path: "quiz/siapa-presiden-ri-yang-mirip-cara-kerjamu.html" },
      {
        path: "quiz/simulasi-b-indo-kelas-6-sd.html",
        statKey: "TKA_Bahasa_Indonesia_Kelas_6_SD_20260212_102145",
      },
      {
        path: "quiz/simulasi-soal-tka-matematika-kelas-6-sd.html",
        statKey: "simulasi_soal_tka_matematika_sd_4februari2026",
      },
      {
        path: "quiz/simulasi-tka-15-soal-bahasa-indonesia-kelas-6-sd.html",
      },
      { path: "quiz/simulasi-tka-15-soal-matematika-kelas-6-sd.html" },
      {
        path: "quiz/simulasi-tka-15-soal-matematika-kelas-9-smp-aljabar.html",
        statKey: "soal_tka_matematika_kelas9smp_30januari2026",
      },
      {
        path: "quiz/simulasi-tka-20-soal-bahasa-indonesia-kelas-9-smp.html",
        statKey: "TKA_Bahasa_Indonesia_SMP_9_20260218_134625",
      },
      { path: "quiz/simulasi-tka-30-soal-mtk-6-sd.html" },
      {
        path: "quiz/simulasi-tka-b-indo-12-sma.html",
        statKey: "TKA_Bahasa_Indonesia_XII_Final_20260206_092500",
      },
      {
        path: "quiz/simulasi-tka-bahasa-indonesia-kelas-6-sd-teks-fiksi-dan-eksposisi.html",
        statKey: "TKA_B_INDONESIA_ORDERED_20260218",
      },
      {
        path: "quiz/simulasi-tka-bahasa-indonesia-kelas-9-smp.html",
        statKey: "Simulasi_TKA_Bahasa_Indonesia_20260208_124150",
      },
      {
        path: "quiz/simulasi-tka-bahasa-inggris-6-sd.html",
        statKey: "Simulasi_TKA_BIngg_6SD_3Feb2026",
      },
      {
        path: "quiz/simulasi-tka-bahasa-inggris-kelas-9-smp.html",
        statKey: "TKA_BahasaInggris_Kelas9SMP_5FEB2026",
      },
      {
        path: "quiz/simulasi-tka-bahasa-inggris-sma.html",
        statKey: "kuis_simulasi_tka_bahasa_inggris_3februari2026",
      },
      { path: "quiz/simulasi-tka-kelas-6-sd-bahasa-indonesia.html" },
      {
        path: "quiz/simulasi-tka-matematika-kelas-12-sma.html",
        statKey: "Simulasi_TKA_MTK_12SMA_5Februari2026",
      },
      {
        path: "quiz/simulasi-tka-mtk-6-sd-bangun-ruang-dan-statistika.html",
        statKey: "Simulasi_Matematika_Kelas_6_SD_20260212_100500",
      },
      {
        path: "quiz/simulasi-tka-mtk-6-sd-geometri.html",
        statKey: "TKA_Matematika_SD_Kelas_6_20260218_094800",
      },
      {
        path: "quiz/simulasi-tka-mtk-9-smp-geometri.html",
        statKey: "Simulasi_TKA_Kelas_9_SMP_20260214_093500",
      },
      {
        path: "quiz/simulasi-tka-mtk-9-smp-materi-statistika-dan-peluang.html",
        statKey: "Simulasi_TKA_Matematika_20260219_100000",
      },
      {
        path: "quiz/simulasi-tka-sd-bahasa-indonesia-dengan-rangking.html",
        statKey: "Simulasi_TKA_Kelas6SD_BahasaIndonesia",
      },
      {
        path: "quiz/simulasi-tka-sd-kelas-6-bahasa-indonesia-amteri-teks-informasi.html",
        statKey: "TKA_Bahasa_Indonesia_SD_20260224_115500",
      },
      {
        path: "quiz/simulasi-tka-sd-matematika-pecahan-senilai.html",
        statKey: "Pecahan_Senilai_SD6_20250522_143000",
      },
      { path: "quiz/simulasi-twk-paskibraka.html" },
      {
        path: "quiz/simulasi-utbk-snbt-2026.html",
        statKey: "utbk_snbt_2026_pro_20260325_143000",
      },
      {
        path: "quiz/tka-b-indo-sd.html",
        statKey: "Simulasi_TKA_Kelas_6_SD_20260225_101215",
      },
      {
        path: "quiz/tools-checklist-mobil-bekas-layak-beli-atau-tidak.html",
      },
      { path: "quiz/warna_helm_pasangan_idaman_260126.html" },
    ],
    polling: [
      { path: "polling/polling-hp-disita.html" },
      {
        path: "polling/polling-mudik-2026-kamu-naik-apa.html",
        statKey: "polling_mudik",
      },
      {
        path: "polling/polling-strategi-mudik-2026-biar-thr-lebaran-tidak-amblas.html",
        statKey: "strategi_mudik_2026",
      },
      { path: "polling/polling-tabrak-begal-atau-diam-saja.html" },
    ],
    game: [
      { path: "game/feed-the-iftar/index.html" },
      { path: "game/match-3/index.html" },
      { path: "game/memory-card/index.html" },
      { path: "game/ramadan-drop-game/index.html" },
      { path: "game/ramadan-trivia/index.html" },
    ],
  };
  const CREATIVE_CATEGORIES = ["quiz", "polling", "game"];
  const CREATIVE_PAGE_SIZE = 6;
  const creativePages = { quiz: 1 };
  let creativeKeyword = "";

  function creativeTitle(path) {
    const parts = path.split("/").filter(Boolean);
    let filename = parts[parts.length - 1];

    // Jika nama file index.html, ambil nama folder induknya
    if (/^index\.html?$/i.test(filename)) {
      filename = parts[parts.length - 2] || filename;
    }

    return filename
      .replace(/\.html?$/i, "")
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase())
      .replace(/\s+/g, " ")
      .trim();
  }

  function getCreativeItems(category) {
    const items = CREATIVE_ITEMS[category] || [];
    if (!creativeKeyword) return items;
    return items.filter((item) => {
      const title = creativeTitle(item.path).toLowerCase();
      return (
        title.includes(creativeKeyword) || category.includes(creativeKeyword)
      );
    });
  }

  function creativeCard(item, index, category) {
    const url = CREATIVE_BUCKET_URL + "/" + item.path;
    const title = creativeTitle(item.path);
    const safeTitle = title.replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
    return `
      <article class="creative-card">
        <div class="creative-card-head">
          <span class="creative-number">${String(index + 1).padStart(2, "0")}</span>
          <h4 class="creative-title">${safeTitle}</h4>
        </div>
        <div class="creative-frame-wrap">
          <iframe
            class="creative-frame creative-frame--${category}"
            src="${url}"
            title="${safeTitle}"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write"
          ></iframe>
        </div>
      </article>`;
  }

  function renderCreativeCategory(category) {
    const items = getCreativeItems(category);

    const cards = document.getElementById(`creative-${category}-cards`);
    const count = document.getElementById(`creative-${category}-count`);
    const pagination = document.getElementById(
      `creative-${category}-pagination`,
    );
    const section = document.getElementById(`creative-${category}`);

    if (!cards || !count) {
      console.warn(`Creative ${category}: container tidak ditemukan.`);
      return;
    }

    // page tidak boleh melebihi total setelah difilter
    const totalPages = Math.max(
      1,
      Math.ceil(items.length / CREATIVE_PAGE_SIZE),
    );
    const currentPage = Math.min(creativePages[category] || 1, totalPages);
    creativePages[category] = currentPage;
    const start = (currentPage - 1) * CREATIVE_PAGE_SIZE;

    const visibleItems =
      category === "quiz"
        ? items.slice(start, start + CREATIVE_PAGE_SIZE)
        : items;

    count.textContent = `${items.length} Content`;

    // sembunyikan section kalau hasil pencarian kosong
    if (section) {
      section.classList.toggle(
        "hidden",
        Boolean(creativeKeyword) && items.length === 0,
      );
    }

    cards.innerHTML = visibleItems
      .map((item, index) => creativeCard(item, start + index, category))
      .join("");

    // Pagination hanya digunakan untuk Quiz.
    if (!pagination) return;

    if (category !== "quiz" || items.length <= CREATIVE_PAGE_SIZE) {
      pagination.innerHTML = "";
      return;
    }

    pagination.innerHTML = `
      <button
        class="creative-page-btn"
        type="button"
        data-page="${currentPage - 1}"
        ${currentPage === 1 ? "disabled" : ""}
      >
        ← Sebelumnya
      </button>

      <span class="creative-page-info">
        Halaman ${currentPage} dari ${totalPages}
      </span>

      <button
        class="creative-page-btn"
        type="button"
        data-page="${currentPage + 1}"
        ${currentPage === totalPages ? "disabled" : ""}
      >
        Selanjutnya →
      </button>
    `;

    pagination.querySelectorAll("[data-page]").forEach((button) => {
      button.addEventListener("click", () => {
        creativePages[category] = Number(button.dataset.page);
        renderCreativeCategory(category);
      });
    });
  }
  function renderAllCreative() {
    CREATIVE_CATEGORIES.forEach(renderCreativeCategory);
  }

  // API untuk script search (karena kode ini di dalam IIFE)
  window.creativeSearch = {
    filter(keyword) {
      creativeKeyword = keyword.trim().toLowerCase();
      CREATIVE_CATEGORIES.forEach((c) => (creativePages[c] = 1));
      renderAllCreative();
      return CREATIVE_CATEGORIES.reduce(
        (sum, c) => sum + getCreativeItems(c).length,
        0,
      );
    },
  };

  renderAllCreative();
})();
