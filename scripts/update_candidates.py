#!/usr/bin/env python3
"""参政党 公認候補予定者一覧ページから最新データを自動取得し JSON/JS を生成するスクリプト"""

from __future__ import annotations

import json
import re
import ssl
import urllib.request
from datetime import datetime, timezone, timedelta
from html.parser import HTMLParser
from pathlib import Path

SOURCE_URL = "https://sanseito.jp/2020/candidate/"
ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
JSON_OUT = DATA_DIR / "candidates.json"
JS_OUT = DATA_DIR / "candidates.js"

JST = timezone(timedelta(hours=9))

PREF_MASTER: dict[str, tuple[int, str, str]] = {
    "n01_hokkaido": (1, "北海道", "北海道"),
    "n02_aomori": (2, "青森県", "青森"),
    "n03_iwate": (3, "岩手県", "岩手"),
    "n04_miyagi": (4, "宮城県", "宮城"),
    "n05_akita": (5, "秋田県", "秋田"),
    "n06_yamagata": (6, "山形県", "山形"),
    "n07_fukushima": (7, "福島県", "福島"),
    "n08_ibaraki": (8, "茨城県", "茨城"),
    "n09_totigi": (9, "栃木県", "栃木"),
    "n10_gunma": (10, "群馬県", "群馬"),
    "n11_saitama": (11, "埼玉県", "埼玉"),
    "n12_chiba": (12, "千葉県", "千葉"),
    "n13_tokyo": (13, "東京都", "東京"),
    "n14_kanagawa": (14, "神奈川県", "神奈川"),
    "n15_nigata": (15, "新潟県", "新潟"),
    "n16_toyama": (16, "富山県", "富山"),
    "n17_ishikawa": (17, "石川県", "石川"),
    "n18_fukui": (18, "福井県", "福井"),
    "n19_yamanashi": (19, "山梨県", "山梨"),
    "n20_nagano": (20, "長野県", "長野"),
    "n21_gifu": (21, "岐阜県", "岐阜"),
    "n22_shizuoka": (22, "静岡県", "静岡"),
    "n23_aichi": (23, "愛知県", "愛知"),
    "n24_mie": (24, "三重県", "三重"),
    "n25_shiga": (25, "滋賀県", "滋賀"),
    "n26_kyoto": (26, "京都府", "京都"),
    "n27_osaka": (27, "大阪府", "大阪"),
    "n28_hyogo": (28, "兵庫県", "兵庫"),
    "n29_nara": (29, "奈良県", "奈良"),
    "n30_wakayama": (30, "和歌山県", "和歌山"),
    "n31_totori": (31, "鳥取県", "鳥取"),
    "n32_shimane": (32, "島根県", "島根"),
    "n33_okayama": (33, "岡山県", "岡山"),
    "n34_hiroshima": (34, "広島県", "広島"),
    "n35_yamaguchi": (35, "山口県", "山口"),
    "n36_tokushima": (36, "徳島県", "徳島"),
    "n37_kagawa": (37, "香川県", "香川"),
    "n38_ehime": (38, "愛媛県", "愛媛"),
    "n39_kochi": (39, "高知県", "高知"),
    "n40_fukuoka": (40, "福岡県", "福岡"),
    "n41_saga": (41, "佐賀県", "佐賀"),
    "n42_nagasaki": (42, "長崎県", "長崎"),
    "n43_kumamoto": (43, "熊本県", "熊本"),
    "n44_oita": (44, "大分県", "大分"),
    "n45_miyazaki": (45, "宮崎県", "宮崎"),
    "n46_kagoshima": (46, "鹿児島県", "鹿児島"),
    "n47_okinawa": (47, "沖縄県", "沖縄"),
}

BLOCK_NAMES: dict[str, str] = {
    "b01_hokkaido": "北海道",
    "b02_tohoku": "東北",
    "b03_kitakanto": "北関東",
    "b04_tokyoto": "東京",
    "b05_minamikanto": "南関東",
    "b06_hokushinetsu": "北陸信越",
    "b07_tokai": "東海",
    "b08_kinki": "近畿",
    "b09_chugoku": "中国",
    "b10_shikoku": "四国",
    "b11_kyushu": "九州",
}

KUBUN_NAMES: dict[str, str] = {
    "kubun_0": "都議会議員選挙",
    "kubun_1": "県議会議員選挙",
    "kubun_2": "区議会議員選挙",
    "kubun_3": "市議会議員選挙",
    "kubun_4": "町議会議員選挙",
    "kubun_5": "村議会議員選挙",
    "kubun_6": "知事選挙",
    "kubun_7": "市区町村長選挙",
    "kubun_8": "道議会議員選挙",
    "kubun_9": "府議会議員選挙",
}


class CandidatePageParser(HTMLParser):
    """候補者ページからフィルター選択肢と各候補者カードを抽出するパーサー"""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.candidates: list[dict] = []
        self.kubun_options: list[dict[str, str]] = []

        # select option parsing
        self._in_select_group: str | None = None
        self._in_option = False
        self._option_val = ""
        self._option_text: list[str] = []

        # candidate item parsing
        self._in_item = False
        self._item_depth = 0
        self._current: dict | None = None

        # inner tag tracking
        self._stack: list[tuple[str, str]] = []  # (tag, class_str)
        self._capture_key: str | None = None
        self._capture_depth = 0
        self._capture_buf: list[str] = []

        # kokuji / toukaihyo label tracking
        self._in_nowrap = False
        self._nowrap_label = ""
        self._in_ex_row = False
        self._ex_head = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr_map = {k: (v or "") for k, v in attrs}
        cls = attr_map.get("class", "")
        classes = cls.split()

        if tag == "select" and "filter-button-group" in classes:
            self._in_select_group = attr_map.get("value-group", "")
        elif self._in_select_group and tag == "option":
            self._in_option = True
            self._option_val = attr_map.get("value", "")
            self._option_text = []

        if tag == "div" and "cnd__item" in classes:
            self._in_item = True
            self._item_depth = 1
            self._current = self._init_candidate(attr_map.get("id", ""), classes)
            return

        if not self._in_item or self._current is None:
            return

        if tag not in {"img", "br", "hr", "meta", "link", "input"}:
            self._item_depth += 1

        self._stack.append((tag, cls))

        # 画像
        if tag == "img":
            src = attr_map.get("src", "").strip()
            if src and "cnd-logo" not in src and "cnd-" not in src:
                # 親が cnd__image の場合
                if any("cnd__image" in c for _, c in self._stack):
                    self._current["photoThumbUrl"] = src
                    self._current["photoUrl"] = re.sub(r"-\d+x\d+(?=\.\w+$)", "", src)

        # SNSリンク
        if tag == "a" and any("cnd--sns" in c for _, c in self._stack):
            href = attr_map.get("href", "").strip()
            if href:
                self._current["sns"].append({
                    "type": self._detect_sns_type(href),
                    "url": href,
                })

        # テキスト抽出ターゲット
        if "cnd--date" in classes:
            self._start_capture("electionDateHeader")
        elif "cnd__info" in classes:
            pass
        elif "rsp" in classes and "bold" in classes and any("cnd__info" in c for _, c in self._stack):
            self._start_capture("constituency")
        elif "ilb" in classes and "bold" in classes and any("cnd__info" in c for _, c in self._stack):
            self._start_capture("electionType")
        elif "cnd--name_l" in classes:
            self._start_capture("name")
        elif "cnd--name_s" in classes:
            self._start_capture("kana")
        elif "cnd--prof" in classes:
            self._start_capture("profile")
        elif "cnd--nowrap" in classes:
            self._in_nowrap = True
            self._nowrap_label = ""
        elif self._in_nowrap and "grayround" in classes:
            self._start_capture("_nowrap_label")
        elif self._in_nowrap and "date" in classes:
            self._start_capture("_nowrap_date")
        elif "cnd--ex" in classes:
            self._in_ex_row = True
            self._ex_head = ""
        elif self._in_ex_row and "cnd--ihead" in classes:
            self._start_capture("_ex_head")
        elif self._in_ex_row and "cnd--ibody" in classes:
            self._start_capture("_ex_body")

    def handle_endtag(self, tag: str) -> None:
        if self._in_select_group == "kubun" and self._in_option and tag == "option":
            val = self._option_val.lstrip(".")
            label = "".join(self._option_text).strip()
            if val != "*" and val:
                self.kubun_options.append({"code": val, "label": label})
            self._in_option = False
        elif tag == "select" and self._in_select_group:
            self._in_select_group = None

        if not self._in_item or self._current is None:
            return

        if self._capture_key is not None and self._item_depth == self._capture_depth:
            text = re.sub(r"\s+", " ", "".join(self._capture_buf)).strip()
            key = self._capture_key
            if key == "_nowrap_label":
                self._nowrap_label = text
            elif key == "_nowrap_date":
                if "告示" in self._nowrap_label:
                    self._current["kokujiDate"] = text
                elif "投開票" in self._nowrap_label:
                    self._current["toukaihyoDate"] = text
            elif key == "_ex_head":
                self._ex_head = text
            elif key == "_ex_body":
                if "年齢" in self._ex_head:
                    self._current["age"] = text
                elif "出身" in self._ex_head:
                    self._current["birthplace"] = text
                elif "略歴" in self._ex_head:
                    self._current["bio"] = text
            else:
                self._current[key] = text
            self._capture_key = None
            self._capture_buf = []

        if self._stack:
            _, closed_cls = self._stack.pop()
            if "cnd--nowrap" in closed_cls:
                self._in_nowrap = False
            if "cnd--ex" in closed_cls:
                self._in_ex_row = False

        if tag not in {"img", "br", "hr", "meta", "link", "input"}:
            self._item_depth -= 1

        if self._item_depth <= 0:
            self._finalize_candidate(self._current)
            self.candidates.append(self._current)
            self._in_item = False
            self._current = None
            self._stack = []

    def handle_data(self, data: str) -> None:
        if self._in_option:
            self._option_text.append(data)
        if self._capture_key is not None:
            self._capture_buf.append(data)

    def _start_capture(self, key: str) -> None:
        self._capture_key = key
        self._capture_depth = self._item_depth
        self._capture_buf = []

    @staticmethod
    def _detect_sns_type(url: str) -> str:
        u = url.lower()
        if "twitter.com" in u or "x.com" in u:
            return "x"
        if "instagram.com" in u:
            return "instagram"
        if "facebook.com" in u:
            return "facebook"
        if "youtube.com" in u or "youtu.be" in u:
            return "youtube"
        if "line.me" in u or "lin.ee" in u:
            return "line"
        return "hp"

    @staticmethod
    def _init_candidate(item_id: str, classes: list[str]) -> dict:
        pref_code = next((c for c in classes if c.startswith("n") and "_" in c), "")
        block_code = next((c for c in classes if c.startswith("b") and "_" in c), "")
        kubun_code = next((c for c in classes if c.startswith("kubun_")), "")
        date_code = next((c for c in classes if c.startswith("date_")), "")

        pref_num, pref_name, pref_short = PREF_MASTER.get(pref_code, (0, "", ""))
        return {
            "id": item_id,
            "prefCode": pref_code,
            "prefNumber": pref_num,
            "prefName": pref_name,
            "prefShort": pref_short,
            "blockCode": block_code,
            "blockName": BLOCK_NAMES.get(block_code, ""),
            "kubunCode": kubun_code,
            "kubunName": KUBUN_NAMES.get(kubun_code, ""),
            "dateCode": date_code,
            "electionDateHeader": "",
            "constituency": "",
            "electionType": "",
            "name": "",
            "kana": "",
            "photoUrl": "",
            "photoThumbUrl": "",
            "profile": "",
            "kokujiDate": "",
            "toukaihyoDate": "",
            "age": "",
            "birthplace": "",
            "bio": "",
            "sns": [],
        }

    @staticmethod
    def _finalize_candidate(cand: dict) -> None:
        if not cand["kubunName"] and cand["electionType"]:
            cand["kubunName"] = cand["electionType"]


def fetch_html(url: str) -> str:
    ctx = ssl.create_default_context()
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
        },
    )
    with urllib.request.urlopen(req, context=ctx, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="replace")


def main() -> None:
    print(f"Fetching {SOURCE_URL} ...")
    html_text = fetch_html(SOURCE_URL)

    parser = CandidatePageParser()
    parser.feed(html_text)

    for opt in parser.kubun_options:
        KUBUN_NAMES[opt["code"]] = opt["label"]

    now_jst = datetime.now(JST).isoformat(timespec="seconds")
    kubun_counts: dict[str, int] = {}
    for c in parser.candidates:
        kc = c["kubunCode"]
        if kc:
            kubun_counts[kc] = kubun_counts.get(kc, 0) + 1

    kubun_list = [
        {
            "code": opt["code"],
            "label": opt["label"],
            "count": kubun_counts.get(opt["code"], 0),
        }
        for opt in parser.kubun_options
    ]

    payload = {
        "updatedAt": now_jst,
        "sourceUrl": SOURCE_URL,
        "targetGoal": 600,
        "totalCount": len(parser.candidates),
        "kubunOptions": kubun_list,
        "candidates": parser.candidates,
    }

    DATA_DIR.mkdir(parents=True, exist_ok=True)

    # 既存の候補者データ（updatedAt以外）と比較し、変化がなければ上書きしない
    if JSON_OUT.exists():
        try:
            existing = json.loads(JSON_OUT.read_text(encoding="utf-8"))
            if (
                existing.get("candidates") == payload["candidates"]
                and existing.get("kubunOptions") == payload["kubunOptions"]
                and existing.get("totalCount") == payload["totalCount"]
            ):
                print(f"No changes in candidate data ({len(parser.candidates)} candidates). Skipping file update.")
                return
        except Exception:
            pass

    JSON_OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    JS_OUT.write_text(
        "window.CANDIDATES_DATA = " + json.dumps(payload, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )

    print(f"Done: {len(parser.candidates)} candidates saved.")
    print(f"  JSON: {JSON_OUT}")
    print(f"  JS  : {JS_OUT}")


if __name__ == "__main__":
    main()
