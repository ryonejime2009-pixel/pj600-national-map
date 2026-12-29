(() => {
  "use strict";

  const PREF_LAYOUT = [
    { code: "n01_hokkaido", short: "北海道", name: "北海道", region: "hokkaido", regionLabel: "北海道", col: "14 / 16", row: "1 / 3" },
    { code: "n02_aomori", short: "青森", name: "青森県", region: "tohoku", regionLabel: "東北", col: "14 / 16", row: "3" },
    { code: "n05_akita", short: "秋田", name: "秋田県", region: "tohoku", regionLabel: "東北", col: "14", row: "4" },
    { code: "n03_iwate", short: "岩手", name: "岩手県", region: "tohoku", regionLabel: "東北", col: "15", row: "4" },
    { code: "n06_yamagata", short: "山形", name: "山形県", region: "tohoku", regionLabel: "東北", col: "14", row: "5" },
    { code: "n04_miyagi", short: "宮城", name: "宮城県", region: "tohoku", regionLabel: "東北", col: "15", row: "5" },

    { code: "n17_ishikawa", short: "石川", name: "石川県", region: "chubu", regionLabel: "北陸信越", col: "11", row: "6" },
    { code: "n16_toyama", short: "富山", name: "富山県", region: "chubu", regionLabel: "北陸信越", col: "12", row: "6" },
    { code: "n15_nigata", short: "新潟", name: "新潟県", region: "chubu", regionLabel: "北陸信越", col: "13", row: "6" },
    { code: "n07_fukushima", short: "福島", name: "福島県", region: "tohoku", regionLabel: "東北", col: "14 / 16", row: "6" },

    { code: "n18_fukui", short: "福井", name: "福井県", region: "chubu", regionLabel: "北陸信越", col: "11", row: "7" },
    { code: "n20_nagano", short: "長野", name: "長野県", region: "chubu", regionLabel: "北陸信越", col: "12", row: "7" },
    { code: "n10_gunma", short: "群馬", name: "群馬県", region: "kanto", regionLabel: "北関東", col: "13", row: "7" },
    { code: "n09_totigi", short: "栃木", name: "栃木県", region: "kanto", regionLabel: "北関東", col: "14", row: "7" },
    { code: "n08_ibaraki", short: "茨城", name: "茨城県", region: "kanto", regionLabel: "北関東", col: "15", row: "7" },

    { code: "n32_shimane", short: "島根", name: "島根県", region: "chugoku", regionLabel: "中国", col: "6", row: "8" },
    { code: "n31_totori", short: "鳥取", name: "鳥取県", region: "chugoku", regionLabel: "中国", col: "7", row: "8" },
    { code: "n28_hyogo", short: "兵庫", name: "兵庫県", region: "kinki", regionLabel: "近畿", col: "8", row: "8" },
    { code: "n26_kyoto", short: "京都", name: "京都府", region: "kinki", regionLabel: "近畿", col: "9", row: "8" },
    { code: "n25_shiga", short: "滋賀", name: "滋賀県", region: "kinki", regionLabel: "近畿", col: "10", row: "8" },
    { code: "n21_gifu", short: "岐阜", name: "岐阜県", region: "chubu", regionLabel: "東海", col: "11", row: "8" },
    { code: "n19_yamanashi", short: "山梨", name: "山梨県", region: "chubu", regionLabel: "南関東・甲信", col: "12", row: "8" },
    { code: "n11_saitama", short: "埼玉", name: "埼玉県", region: "kanto", regionLabel: "北関東", col: "13", row: "8" },
    { code: "n13_tokyo", short: "東京", name: "東京都", region: "kanto", regionLabel: "東京", col: "14", row: "8" },
    { code: "n12_chiba", short: "千葉", name: "千葉県", region: "kanto", regionLabel: "南関東", col: "15", row: "8 / 10" },

    { code: "n41_saga", short: "佐賀", name: "佐賀県", region: "kyushu", regionLabel: "九州", col: "1", row: "9" },
    { code: "n40_fukuoka", short: "福岡", name: "福岡県", region: "kyushu", regionLabel: "九州", col: "2", row: "9" },
    { code: "n44_oita", short: "大分", name: "大分県", region: "kyushu", regionLabel: "九州", col: "3", row: "9" },
    { code: "n35_yamaguchi", short: "山口", name: "山口県", region: "chugoku", regionLabel: "中国", col: "5", row: "9" },
    { code: "n34_hiroshima", short: "広島", name: "広島県", region: "chugoku", regionLabel: "中国", col: "6", row: "9" },
    { code: "n33_okayama", short: "岡山", name: "岡山県", region: "chugoku", regionLabel: "中国", col: "7", row: "9" },
    { code: "n27_osaka", short: "大阪", name: "大阪府", region: "kinki", regionLabel: "近畿", col: "8", row: "9" },
    { code: "n29_nara", short: "奈良", name: "奈良県", region: "kinki", regionLabel: "近畿", col: "9", row: "9" },
    { code: "n24_mie", short: "三重", name: "三重県", region: "kinki", regionLabel: "東海・近畿", col: "10", row: "9" },
    { code: "n23_aichi", short: "愛知", name: "愛知県", region: "chubu", regionLabel: "東海", col: "11", row: "9" },
    { code: "n22_shizuoka", short: "静岡", name: "静岡県", region: "chubu", regionLabel: "東海", col: "12", row: "9" },
    { code: "n14_kanagawa", short: "神奈川", name: "神奈川県", region: "kanto", regionLabel: "南関東", col: "13 / 15", row: "9" },

    { code: "n42_nagasaki", short: "長崎", name: "長崎県", region: "kyushu", regionLabel: "九州", col: "1", row: "10" },
    { code: "n43_kumamoto", short: "熊本", name: "熊本県", region: "kyushu", regionLabel: "九州", col: "2", row: "10" },
    { code: "n45_miyazaki", short: "宮崎", name: "宮崎県", region: "kyushu", regionLabel: "九州", col: "3", row: "10" },
    { code: "n30_wakayama", short: "和歌山", name: "和歌山県", region: "kinki", regionLabel: "近畿", col: "8 / 10", row: "10" },

    { code: "n46_kagoshima", short: "鹿児島", name: "鹿児島県", region: "kyushu", regionLabel: "九州", col: "2 / 4", row: "11" },
    { code: "n38_ehime", short: "愛媛", name: "愛媛県", region: "shikoku", regionLabel: "四国", col: "6", row: "10" },
    { code: "n37_kagawa", short: "香川", name: "香川県", region: "shikoku", regionLabel: "四国", col: "7", row: "10" },

    { code: "n47_okinawa", short: "沖縄", name: "沖縄県", region: "kyushu", regionLabel: "九州・沖縄", col: "1", row: "11" },
    { code: "n39_kochi", short: "高知", name: "高知県", region: "shikoku", regionLabel: "四国", col: "6", row: "11" },
    { code: "n36_tokushima", short: "徳島", name: "徳島県", region: "shikoku", regionLabel: "四国", col: "7", row: "11" },
  ];

  const PREF_BY_CODE = Object.fromEntries(PREF_LAYOUT.map((p) => [p.code, p]));
  const PREF_ASSEMBLY_CODES = new Set(["kubun_0", "kubun_1", "kubun_8", "kubun_9"]);
  const MUNI_ASSEMBLY_CODES = new Set(["kubun_2", "kubun_3", "kubun_4", "kubun_5"]);

  const SNS_LABELS = {
    x: "X (旧Twitter)",
    instagram: "Instagram",
    facebook: "Facebook",
    youtube: "YouTube",
    line: "LINE",
    hp: "公式HP",
  };

  let rawData = null;
  let state = {
    group: "all",
    pref: "all",
    city: "all",
    kubun: "all",
    date: "all",
    query: "",
    modalList: [],
    modalIndex: 0,
    modalPrefCode: null,
    modalPrefFiltered: [],
    modalRegionName: null,
    cameFromRegionList: false,
  };

  const els = {
    updatedAtText: document.getElementById("updatedAtText"),
    totalCountDisplay: document.getElementById("totalCountDisplay"),
    targetGoalDisplay: document.getElementById("targetGoalDisplay"),
    filteredCountDisplay: document.getElementById("filteredCountDisplay"),
    coveredPrefDisplay: document.getElementById("coveredPrefDisplay"),
    progressBar: document.getElementById("progressBar"),
    filterTabs: Array.from(document.querySelectorAll(".filter-tab")),
    prefSelect: document.getElementById("prefSelect"),
    citySelect: document.getElementById("citySelect"),
    kubunSelect: document.getElementById("kubunSelect"),
    dateSelect: document.getElementById("dateSelect"),
    searchInput: document.getElementById("searchInput"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    japanTileMap: document.getElementById("japanTileMap"),
    listCountBadge: document.getElementById("listCountBadge"),
    candidateGrid: document.getElementById("candidateGrid"),
    emptyState: document.getElementById("emptyState"),
    modalBackdrop: document.getElementById("modalBackdrop"),
    modalCloseBtn: document.getElementById("modalCloseBtn"),
    modalPrefMapView: document.getElementById("modalPrefMapView"),
    modalPrefBlockTag: document.getElementById("modalPrefBlockTag"),
    modalPrefMapTitle: document.getElementById("modalPrefMapTitle"),
    modalPrefMapSubtitle: document.getElementById("modalPrefMapSubtitle"),
    prefRegionMapGrid: document.getElementById("prefRegionMapGrid"),
    modalPrefView: document.getElementById("modalPrefView"),
    backToPrefMapBtn: document.getElementById("backToPrefMapBtn"),
    modalPrefRegion: document.getElementById("modalPrefRegion"),
    modalTitle: document.getElementById("modalTitle"),
    modalPrefSubtitle: document.getElementById("modalPrefSubtitle"),
    modalPrefCandidates: document.getElementById("modalPrefCandidates"),
    modalPrefEmpty: document.getElementById("modalPrefEmpty"),
    modalProfileView: document.getElementById("modalProfileView"),
    backToPrefBtn: document.getElementById("backToPrefBtn"),
    prevCandBtn: document.getElementById("prevCandBtn"),
    nextCandBtn: document.getElementById("nextCandBtn"),
    profileIndexText: document.getElementById("profileIndexText"),
    profilePhoto: document.getElementById("profilePhoto"),
    profilePrefBadge: document.getElementById("profilePrefBadge"),
    profileKubunBadge: document.getElementById("profileKubunBadge"),
    profileDateBadge: document.getElementById("profileDateBadge"),
    profileConstituency: document.getElementById("profileConstituency"),
    profileName: document.getElementById("profileName"),
    profileKana: document.getElementById("profileKana"),
    profileFacts: document.getElementById("profileFacts"),
    profileSnsWrap: document.getElementById("profileSnsWrap"),
    profileSnsLinks: document.getElementById("profileSnsLinks"),
    profileText: document.getElementById("profileText"),
  };

  async function loadData() {
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("data/candidates.json", { cache: "no-store" });
        if (res.ok) {
          return await res.json();
        }
      } catch (_) {
        // file:// またはオフライン時は candidates.js へフォールバック
      }
    }
    if (window.CANDIDATES_DATA) {
      return window.CANDIDATES_DATA;
    }
    throw new Error("候補者データを読み込めませんでした。");
  }

  function formatUpdatedAt(isoStr) {
    if (!isoStr) return "更新日時不明";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return `最終更新: ${d.getFullYear()}/${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  function populateSelectors() {
    updatePrefSelector();

    const kubuns = rawData.kubunOptions || [];
    kubuns.forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k.code;
      opt.textContent = `${k.label} (${k.count}名)`;
      els.kubunSelect.appendChild(opt);
    });

    const dateMap = new Map();
    rawData.candidates.forEach((c) => {
      if (c.dateCode && !dateMap.has(c.dateCode)) {
        const label = c.toukaihyoDate || c.electionDateHeader || "投開票日未定";
        dateMap.set(c.dateCode, label);
      }
    });
    Array.from(dateMap.entries()).forEach(([code, label]) => {
      const opt = document.createElement("option");
      opt.value = code;
      opt.textContent = label;
      els.dateSelect.appendChild(opt);
    });

    updateCitySelector();
  }

  function updatePrefSelector() {
    const matched = getCandidatesMatchingFilters({ ignorePref: true, ignoreCity: true });
    const prefCounts = new Map();
    matched.forEach((c) => {
      prefCounts.set(c.prefCode, (prefCounts.get(c.prefCode) || 0) + 1);
    });

    els.prefSelect.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = "すべての都道府県";
    els.prefSelect.appendChild(allOpt);

    const sortedPrefs = [...PREF_LAYOUT].sort((a, b) => a.code.localeCompare(b.code));
    sortedPrefs.forEach((p) => {
      const cnt = prefCounts.get(p.code) || 0;
      const opt = document.createElement("option");
      opt.value = p.code;
      opt.textContent = `${p.name} (${cnt}名)`;
      els.prefSelect.appendChild(opt);
    });

    els.prefSelect.value = state.pref;
  }

  function updateCitySelector() {
    els.citySelect.innerHTML = "";
    if (state.pref === "all") {
      const opt = document.createElement("option");
      opt.value = "all";
      opt.textContent = "都道府県を選択してください";
      els.citySelect.appendChild(opt);
      els.citySelect.disabled = true;
      state.city = "all";
      return;
    }

    const pref = PREF_BY_CODE[state.pref];
    const matched = getCandidatesMatchingFilters({ ignoreCity: true });
    const cityCounts = new Map();
    matched.forEach((c) => {
      const label = cleanConstituencyLabel(state.pref, c.constituency);
      cityCounts.set(label, (cityCounts.get(label) || 0) + 1);
    });

    if (state.city !== "all" && !cityCounts.has(state.city)) {
      state.city = "all";
    }

    const allOpt = document.createElement("option");
    allOpt.value = "all";
    allOpt.textContent = `${pref ? pref.name : ""}のすべて (${matched.length}名)`;
    els.citySelect.appendChild(allOpt);

    Array.from(cityCounts.entries())
      .sort((a, b) => a[0].localeCompare(b[0], "ja"))
      .forEach(([label, cnt]) => {
        const opt = document.createElement("option");
        opt.value = label;
        opt.textContent = `${label} (${cnt}名)`;
        els.citySelect.appendChild(opt);
      });

    els.citySelect.disabled = false;
    els.citySelect.value = state.city;
  }

  const ELECTION_TIER_MAP = {
    kubun_0: { tier: "tier-pref", label: "都議会", order: 1 },
    kubun_1: { tier: "tier-pref", label: "県議会", order: 1 },
    kubun_8: { tier: "tier-pref", label: "道議会", order: 1 },
    kubun_9: { tier: "tier-pref", label: "府議会", order: 1 },
    kubun_2: { tier: "tier-city", label: "区議会", order: 2 },
    kubun_3: { tier: "tier-city", label: "市議会", order: 2 },
    kubun_4: { tier: "tier-city", label: "町議会", order: 3 },
    kubun_5: { tier: "tier-city", label: "村議会", order: 3 },
  };

  function getElectionTierInfo(cand) {
    if (ELECTION_TIER_MAP[cand.kubunCode]) {
      return ELECTION_TIER_MAP[cand.kubunCode];
    }
    return { tier: "tier-city", label: cand.electionType || cand.kubunName || "議員選", order: 4 };
  }

  function sortCandidatesByElectionTier(list) {
    return [...list].sort((a, b) => getElectionTierInfo(a).order - getElectionTierInfo(b).order);
  }

  function getCandidatesMatchingFilters(options = {}) {
    const q = state.query.trim().toLowerCase();
    return rawData.candidates.filter((c) => {
      if (state.group === "pref_assembly" && !PREF_ASSEMBLY_CODES.has(c.kubunCode)) return false;
      if (state.group === "muni_assembly" && !MUNI_ASSEMBLY_CODES.has(c.kubunCode)) return false;
      if (!options.ignorePref && state.pref !== "all" && c.prefCode !== state.pref) return false;
      if (!options.ignoreCity && state.city !== "all") {
        const label = cleanConstituencyLabel(c.prefCode, c.constituency);
        if (label !== state.city) return false;
      }
      if (state.kubun !== "all" && c.kubunCode !== state.kubun) return false;
      if (state.date !== "all" && c.dateCode !== state.date) return false;
      if (q) {
        const hay = `${c.name} ${c.kana} ${c.constituency} ${c.prefName} ${c.electionType}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getFilteredCandidates() {
    return getCandidatesMatchingFilters();
  }

  function getDaysUntilElection(cand) {
    const m = /^date_(\d+)$/.exec(cand.dateCode || "");
    let targetUtcMs = null;
    if (m) {
      targetUtcMs = Number(m[1]) * 1000;
    } else if (cand.toukaihyoDate) {
      const jm = /令和(\d+)年(\d+)月(\d+)日/.exec(cand.toukaihyoDate);
      if (jm) {
        targetUtcMs = Date.UTC(2018 + Number(jm[1]), Number(jm[2]) - 1, Number(jm[3]));
      }
    }
    if (targetUtcMs === null) return null;
    const now = new Date();
    const todayUtcMs = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((targetUtcMs - todayUtcMs) / 86400000);
  }

  function createCandidateCard(cand, onClick) {
    const daysLeft = getDaysUntilElection(cand);
    const isSoon = daysLeft !== null && daysLeft >= 0 && daysLeft <= 30;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cand-card${isSoon ? " is-soon" : ""}`;

    if (isSoon && cand.toukaihyoDate) {
      const soonTag = document.createElement("span");
      soonTag.className = "cand-card-soon-tag";
      const dayLabel = daysLeft === 0 ? "本日投票" : `あと${daysLeft}日`;
      soonTag.textContent = `投開票: ${cand.toukaihyoDate}（${dayLabel}）`;
      btn.appendChild(soonTag);
    }

    const img = document.createElement("img");
    img.className = "cand-card-photo";
    img.src = cand.photoThumbUrl || cand.photoUrl || "";
    img.alt = cand.name;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "cand-card-info";

    const badges = document.createElement("div");
    badges.className = "cand-card-badges";

    const prefBadge = document.createElement("span");
    prefBadge.className = "mini-badge";
    prefBadge.textContent = cand.prefShort || cand.prefName;

    const kubunBadge = document.createElement("span");
    kubunBadge.className = "mini-badge kubun";
    kubunBadge.textContent = cand.electionType || cand.kubunName;

    badges.append(prefBadge, kubunBadge);

    const area = document.createElement("div");
    area.className = "cand-card-area";
    area.textContent = cand.constituency;

    const name = document.createElement("div");
    name.className = "cand-card-name";
    name.textContent = cand.name;

    info.append(badges, area, name);
    if (cand.toukaihyoDate) {
      const dateEl = document.createElement("div");
      dateEl.className = "cand-card-date";
      dateEl.textContent = `投開票: ${cand.toukaihyoDate}`;
      info.appendChild(dateEl);
    }
    btn.append(img, info);
    btn.addEventListener("click", onClick);
    return btn;
  }

  function render() {
    const filtered = getFilteredCandidates();
    const byPref = new Map();
    PREF_LAYOUT.forEach((p) => byPref.set(p.code, []));
    filtered.forEach((c) => {
      if (byPref.has(c.prefCode)) {
        byPref.get(c.prefCode).push(c);
      }
    });

    // 進捗バー
    const total = rawData.totalCount || rawData.candidates.length;
    const goal = rawData.targetGoal || 600;
    els.totalCountDisplay.textContent = total;
    els.targetGoalDisplay.textContent = goal;
    els.filteredCountDisplay.textContent = filtered.length;
    const coveredCount = Array.from(byPref.values()).filter((arr) => arr.length > 0).length;
    els.coveredPrefDisplay.textContent = coveredCount;
    els.progressBar.style.width = `${Math.min(100, (total / goal) * 100).toFixed(1)}%`;

    // 47都道府県タイルマップ
    els.japanTileMap.innerHTML = "";
    PREF_LAYOUT.forEach((pref) => {
      const list = byPref.get(pref.code) || [];

      const tile = document.createElement("button");
      tile.type = "button";
      const isSelected = state.pref === pref.code || state.modalPrefCode === pref.code;
      const isShikokuTop = pref.code === "n38_ehime" || pref.code === "n37_kagawa";
      tile.className = `pref-tile region-${pref.region}${list.length > 0 ? " has-candidates" : ""}${isSelected ? " is-selected" : ""}${isShikokuTop ? " is-shikoku-top" : ""}`;
      tile.style.gridColumn = pref.col;
      tile.style.gridRow = pref.row;
      tile.setAttribute("aria-label", `${pref.name}（${list.length}名）`);

      const nameEl = document.createElement("span");
      nameEl.className = "pref-name";
      nameEl.textContent = pref.short;

      const countEl = document.createElement("span");
      countEl.className = "pref-count";
      countEl.textContent = `${list.length}名`;

      tile.append(nameEl, countEl);
      tile.addEventListener("click", () => {
        els.japanTileMap.querySelectorAll(".pref-tile.is-selected").forEach((el) => el.classList.remove("is-selected"));
        tile.classList.add("is-selected");
        openPrefMapModal(pref.code, list);
      });
      els.japanTileMap.appendChild(tile);
    });

    // 下部一覧
    els.listCountBadge.textContent = `${filtered.length}名`;
    els.candidateGrid.innerHTML = "";
    els.emptyState.hidden = filtered.length > 0;
    filtered.forEach((cand, idx) => {
      const card = createCandidateCard(cand, () => {
        state.modalPrefCode = null;
        state.modalRegionName = null;
        state.cameFromRegionList = false;
        state.modalList = filtered;
        state.modalIndex = idx;
        openProfileModal();
      });
      els.candidateGrid.appendChild(card);
    });
  }

  function matchCandidateRegion(prefCode, cand) {
    const mapCfg = (window.PREF_REGIONS_MAP || {})[prefCode];
    if (!mapCfg || !mapCfg.regions || mapCfg.regions.length === 0) return null;
    const pref = PREF_BY_CODE[prefCode];
    let clean = cand.constituency || "";
    if (pref && clean.startsWith(pref.name)) {
      clean = clean.slice(pref.name.length);
    }
    const hit = mapCfg.regions.find((r) =>
      r.keywords.some((kw) => clean.includes(kw))
    );
    return (hit || mapCfg.regions[0]).id;
  }

  function cleanConstituencyLabel(prefCode, rawConstituency) {
    const pref = PREF_BY_CODE[prefCode];
    let s = rawConstituency || "";
    if (pref && s.startsWith(pref.name)) {
      s = s.slice(pref.name.length);
    }
    return s.replace(/^[（(](.+)[）)]$/, "$1") || rawConstituency;
  }

  /* 第2段階：県単位の地域別マップを開く */
  function openPrefMapModal(prefCode, list) {
    const pref = PREF_BY_CODE[prefCode];
    state.modalPrefCode = prefCode;
    state.modalPrefFiltered = list;
    state.modalRegionName = null;

    const mapCfg = (window.PREF_REGIONS_MAP || {})[prefCode];
    if (!mapCfg) {
      openRegionListModal(pref ? pref.name : "地域一覧", list, false);
      return;
    }

    els.modalPrefBlockTag.textContent = pref ? pref.regionLabel : "";
    els.modalPrefMapTitle.textContent = pref ? `${pref.name} 地域別 候補予定者マップ（${list.length}名）` : "地域別マップ";
    els.modalPrefMapSubtitle.textContent = "各候補者の顔写真をクリックすると、大きなプロフィール画面が開きます";

    const byRegion = new Map();
    mapCfg.regions.forEach((r) => byRegion.set(r.id, []));
    list.forEach((cand) => {
      const rid = matchCandidateRegion(prefCode, cand);
      if (byRegion.has(rid)) {
        byRegion.get(rid).push(cand);
      }
    });

    els.prefRegionMapGrid.innerHTML = "";
    els.prefRegionMapGrid.style.gridTemplateColumns = `repeat(${mapCfg.cols || 2}, minmax(0, 1fr))`;

    mapCfg.regions.forEach((reg) => {
      const regList = sortCandidatesByElectionTier(byRegion.get(reg.id) || []);
      const block = document.createElement("div");
      block.className = `region-block${regList.length > 0 ? " has-cands" : ""}`;
      block.style.gridColumn = reg.col;
      block.style.gridRow = reg.row;

      const headBtn = document.createElement("button");
      headBtn.type = "button";
      headBtn.className = "region-block-head";
      headBtn.style.background = reg.color || "#f3f4f6";
      headBtn.innerHTML = `<span class="region-block-title">${reg.name}</span><span class="region-block-count">${regList.length}名</span>`;
      headBtn.addEventListener("click", () => {
        openRegionListModal(`${pref ? pref.name + " " : ""}${reg.name}`, regList, true);
      });
      block.appendChild(headBtn);

      if (regList.length > 0) {
        const wrap = document.createElement("div");
        wrap.className = "photo-cards-wrap";
        regList.forEach((cand, idx) => {
          const areaLabel = cleanConstituencyLabel(prefCode, cand.constituency);
          const daysLeft = getDaysUntilElection(cand);
          const isSoon = daysLeft !== null && daysLeft >= 0 && daysLeft <= 30;
          const tierInfo = getElectionTierInfo(cand);

          const cardBtn = document.createElement("button");
          cardBtn.type = "button";
          cardBtn.className = `photo-mini-card ${tierInfo.tier}${isSoon ? " is-soon" : ""}`;

          if (isSoon && cand.toukaihyoDate) {
            const soonEl = document.createElement("div");
            soonEl.className = "photo-mini-soon";
            const dayLabel = daysLeft === 0 ? "本日" : `あと${daysLeft}日`;
            soonEl.textContent = `${cand.toukaihyoDate.replace(/^令和\d+年/, "")}（${dayLabel}）`;
            cardBtn.appendChild(soonEl);
          }

          const headerEl = document.createElement("div");
          headerEl.className = "photo-mini-header";

          const kubunEl = document.createElement("div");
          kubunEl.className = "photo-mini-kubun";
          kubunEl.textContent = tierInfo.label;

          const areaEl = document.createElement("div");
          areaEl.className = "photo-mini-area";
          areaEl.textContent = areaLabel;

          headerEl.append(kubunEl, areaEl);

          const imgWrap = document.createElement("div");
          imgWrap.className = "photo-mini-img-wrap";
          const img = document.createElement("img");
          img.src = cand.photoThumbUrl || cand.photoUrl || "";
          img.alt = cand.name;
          img.loading = "lazy";
          imgWrap.appendChild(img);

          const nameEl = document.createElement("div");
          nameEl.className = "photo-mini-name";
          const rawName = (cand.name || "").trim();
          const nameParts = rawName.split(/[\s　]+/).filter(Boolean);
          if (rawName.length >= 8 && nameParts.length >= 2) {
            const lastEl = document.createElement("span");
            lastEl.textContent = nameParts[0];
            const firstEl = document.createElement("span");
            firstEl.textContent = nameParts.slice(1).join(" ");
            nameEl.append(lastEl, firstEl);
          } else {
            const singleEl = document.createElement("span");
            singleEl.textContent = rawName;
            nameEl.appendChild(singleEl);
          }

          cardBtn.append(headerEl, imgWrap, nameEl);
          cardBtn.addEventListener("click", () => {
            state.modalRegionName = `${pref ? pref.name + " " : ""}${reg.name}`;
            state.cameFromRegionList = false;
            state.modalList = regList;
            state.modalIndex = idx;
            openProfileModal();
          });
          wrap.appendChild(cardBtn);
        });
        block.appendChild(wrap);
      } else {
        const emptyNote = document.createElement("div");
        emptyNote.className = "region-empty-note";
        emptyNote.textContent = "候補予定者 募集中（地域名をクリックで応募案内）";
        block.appendChild(emptyNote);
      }

      els.prefRegionMapGrid.appendChild(block);
    });

    els.modalPrefMapView.hidden = false;
    els.modalPrefView.hidden = true;
    els.modalProfileView.hidden = true;
    showModal();
  }

  /* 地域別一覧ビュー */
  function openRegionListModal(regionTitle, list, allowBackToMap) {
    state.modalRegionName = regionTitle;
    state.modalList = list;
    state.cameFromRegionList = true;

    if (list.length === 1) {
      state.cameFromRegionList = false;
      state.modalIndex = 0;
      openProfileModal();
      return;
    }

    const pref = state.modalPrefCode ? PREF_BY_CODE[state.modalPrefCode] : null;
    els.backToPrefMapBtn.hidden = !allowBackToMap || !state.modalPrefCode;
    els.modalPrefRegion.textContent = pref ? pref.regionLabel : "";
    els.modalTitle.textContent = `${regionTitle} の公認候補予定者`;
    els.modalPrefSubtitle.textContent = `${list.length}名の公認候補予定者がいます（クリックで大きなプロフィールを表示）`;

    els.modalPrefCandidates.innerHTML = "";
    if (list.length === 0) {
      els.modalPrefEmpty.hidden = false;
    } else {
      els.modalPrefEmpty.hidden = true;
      list.forEach((cand, idx) => {
        const card = createCandidateCard(cand, () => {
          state.modalIndex = idx;
          openProfileModal();
        });
        els.modalPrefCandidates.appendChild(card);
      });
    }

    els.modalPrefMapView.hidden = true;
    els.modalPrefView.hidden = false;
    els.modalProfileView.hidden = true;
    showModal();
  }

  function openProfileModal() {
    const cand = state.modalList[state.modalIndex];
    if (!cand) return;

    if (state.cameFromRegionList && state.modalList.length > 1) {
      els.backToPrefBtn.hidden = false;
      els.backToPrefBtn.textContent = "← 地域一覧へ戻る";
    } else if (state.modalPrefCode) {
      els.backToPrefBtn.hidden = false;
      els.backToPrefBtn.textContent = "← 県別マップへ戻る";
    } else {
      els.backToPrefBtn.hidden = true;
    }
    els.profileIndexText.textContent = `${state.modalIndex + 1} / ${state.modalList.length}`;
    els.prevCandBtn.disabled = state.modalIndex <= 0;
    els.nextCandBtn.disabled = state.modalIndex >= state.modalList.length - 1;

    els.profilePhoto.src = cand.photoUrl || cand.photoThumbUrl || "";
    els.profilePhoto.alt = cand.name;
    els.profilePhoto.onerror = () => {
      if (cand.photoThumbUrl && els.profilePhoto.src !== cand.photoThumbUrl) {
        els.profilePhoto.src = cand.photoThumbUrl;
      }
    };

    els.profilePrefBadge.textContent = cand.prefName;
    els.profileKubunBadge.textContent = cand.electionType || cand.kubunName;
    els.profileDateBadge.textContent = cand.electionDateHeader || "投開票日未定";
    els.profileConstituency.textContent = cand.constituency;
    els.profileName.textContent = cand.name;
    els.profileKana.textContent = cand.kana;

    const facts = [
      ["告示日", cand.kokujiDate],
      ["投開票日", cand.toukaihyoDate],
      ["年齢", cand.age],
      ["出身地", cand.birthplace],
      ["略歴", cand.bio],
    ].filter(([, val]) => Boolean(val));

    els.profileFacts.innerHTML = "";
    facts.forEach(([label, val]) => {
      const dt = document.createElement("dt");
      dt.textContent = label;
      const dd = document.createElement("dd");
      dd.textContent = val;
      els.profileFacts.append(dt, dd);
    });

    els.profileSnsLinks.innerHTML = "";
    if (cand.sns && cand.sns.length > 0) {
      els.profileSnsWrap.hidden = false;
      cand.sns.forEach((s) => {
        const a = document.createElement("a");
        a.className = `sns-btn ${s.type}`;
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = SNS_LABELS[s.type] || "リンク";
        els.profileSnsLinks.appendChild(a);
      });
    } else {
      els.profileSnsWrap.hidden = true;
    }

    els.profileText.textContent = cand.profile || "プロフィール情報は準備中です。";

    els.modalPrefMapView.hidden = true;
    els.modalPrefView.hidden = true;
    els.modalProfileView.hidden = false;
    showModal();
  }

  function showModal() {
    els.modalBackdrop.hidden = false;
    els.modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    els.modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function bindEvents() {
    els.filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        els.filterTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        state.group = tab.dataset.group;
        state.kubun = "all";
        els.kubunSelect.value = "all";
        updatePrefSelector();
        updateCitySelector();
        render();
      });
    });

    els.prefSelect.addEventListener("change", (e) => {
      state.pref = e.target.value;
      state.city = "all";
      updateCitySelector();
      render();
    });

    els.citySelect.addEventListener("change", (e) => {
      state.city = e.target.value;
      render();
    });

    els.kubunSelect.addEventListener("change", (e) => {
      state.kubun = e.target.value;
      if (state.kubun !== "all") {
        state.group = "all";
        els.filterTabs.forEach((t) => t.classList.toggle("active", t.dataset.group === "all"));
      }
      updatePrefSelector();
      updateCitySelector();
      render();
    });

    els.dateSelect.addEventListener("change", (e) => {
      state.date = e.target.value;
      updatePrefSelector();
      updateCitySelector();
      render();
    });

    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      updatePrefSelector();
      updateCitySelector();
      render();
    });

    els.resetFilterBtn.addEventListener("click", () => {
      state.group = "all";
      state.pref = "all";
      state.city = "all";
      state.kubun = "all";
      state.date = "all";
      state.query = "";
      els.filterTabs.forEach((t) => t.classList.toggle("active", t.dataset.group === "all"));
      updatePrefSelector();
      updateCitySelector();
      els.kubunSelect.value = "all";
      els.dateSelect.value = "all";
      els.searchInput.value = "";
      render();
    });

    els.modalCloseBtn.addEventListener("click", closeModal);
    els.modalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.modalBackdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.modalBackdrop.hidden) closeModal();
    });

    els.backToPrefMapBtn.addEventListener("click", () => {
      if (state.modalPrefCode) {
        openPrefMapModal(state.modalPrefCode, state.modalPrefFiltered);
      }
    });

    els.backToPrefBtn.addEventListener("click", () => {
      if (state.cameFromRegionList && state.modalList.length > 1) {
        openRegionListModal(state.modalRegionName || "地域一覧", state.modalList, Boolean(state.modalPrefCode));
      } else if (state.modalPrefCode) {
        openPrefMapModal(state.modalPrefCode, state.modalPrefFiltered);
      }
    });

    els.prevCandBtn.addEventListener("click", () => {
      if (state.modalIndex > 0) {
        state.modalIndex -= 1;
        openProfileModal();
      }
    });

    els.nextCandBtn.addEventListener("click", () => {
      if (state.modalIndex < state.modalList.length - 1) {
        state.modalIndex += 1;
        openProfileModal();
      }
    });
  }

  async function init() {
    try {
      rawData = await loadData();
      els.updatedAtText.textContent = formatUpdatedAt(rawData.updatedAt);
      populateSelectors();
      bindEvents();
      render();
    } catch (err) {
      els.updatedAtText.textContent = "読込エラー";
      els.emptyState.hidden = false;
      els.emptyState.textContent = err.message;
    }
  }

  init();
})();
