#!/usr/bin/env python3
"""前回更新から新しく追加された候補予定者を検出し、X（旧Twitter）紹介文を生成するスクリプト"""

from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
CURR_JSON = ROOT_DIR / "data" / "candidates.json"
SITE_URL = "https://ryonejime2009-pixel.github.io/pj600-national-map/"


def extract_x_handle(sns_list: list[dict]) -> str:
    for s in sns_list or []:
        if s.get("type") == "x":
            m = re.search(r"(?:x\.com|twitter\.com)/([A-Za-z0-9_]+)", s.get("url", ""))
            if m and m.group(1).lower() not in {"intent", "share", "home", "search"}:
                return f"@{m.group(1)}"
    return ""


def clean_city_tag(pref_name: str, constituency: str) -> str:
    s = constituency or ""
    if pref_name and s.startswith(pref_name):
        s = s[len(pref_name):]
    s = re.sub(r"^[（(](.+)[）)]$", r"\1", s)
    m = re.match(r"([^\s・（(]+[市区町村])", s)
    return m.group(1) if m else ""


def build_x_post(cand: dict, total_count: int) -> str:
    pref = cand.get("prefName", "")
    area = cand.get("constituency", "")
    etype = cand.get("electionType") or cand.get("kubunName") or ""
    name = cand.get("name", "")
    profile = re.sub(r"\s+", " ", cand.get("profile", "")).strip()
    bio = re.sub(r"\s+", " ", cand.get("bio", "")).strip()
    date_str = cand.get("toukaihyoDate", "")
    handle = extract_x_handle(cand.get("sns", []))

    lines = [
        "新たに立候補して下さいました！",
        "",
        f"{area}（{etype}）",
        f"{name} さん" + (f"（{handle}）" if handle else ""),
    ]

    intro = profile or bio
    if intro:
        short_intro = intro if len(intro) <= 65 else intro[:64] + "…"
        lines.append("")
        lines.append(short_intro)

    if date_str:
        lines.append(f"投開票：{date_str}")

    city_tag = clean_city_tag(pref, area)
    tags = ["#参政党", "#PJ600"]
    if pref:
        tags.append(f"#{pref}")
    if city_tag:
        tags.append(f"#{city_tag}")

    lines.append("")
    lines.append(f"全国マップ（現在{total_count}名）👇")
    lines.append(SITE_URL)
    lines.append(" ".join(tags))
    return "\n".join(lines)


def build_x_summary_post(added: list[dict], total_count: int) -> str:
    """新規追加された候補者（1名または複数名）を1投稿にまとめて出力する"""
    if len(added) == 1:
        return build_x_post(added[0], total_count)

    lines = ["新たに立候補して下さいました！", ""]
    prefs: list[str] = []
    for c in added:
        pref = c.get("prefName", "")
        if pref and pref not in prefs:
            prefs.append(pref)
        area = c.get("constituency", "")
        etype = (c.get("electionType") or c.get("kubunName") or "").replace("議員選挙", "選")
        name = c.get("name", "")
        handle = extract_x_handle(c.get("sns", []))
        line = f"▶ {area}（{etype}）{name} さん"
        if handle:
            line += f" {handle}"
        lines.append(line)

    tags = ["#参政党", "#PJ600"] + [f"#{p}" for p in prefs[:4]]
    lines.append("")
    lines.append(f"全国マップ（現在{total_count}名）👇")
    lines.append(SITE_URL)
    lines.append(" ".join(tags))
    return "\n".join(lines)


def main() -> None:
    curr = json.loads(CURR_JSON.read_text(encoding="utf-8"))
    try:
        prev_raw = subprocess.check_output(
            ["git", "show", "HEAD~1:data/candidates.json"],
            cwd=ROOT_DIR,
            stderr=subprocess.DEVNULL,
        ).decode("utf-8")
        prev = json.loads(prev_raw)
    except Exception:
        prev = {"candidates": []}

    prev_ids = {c["id"] for c in prev.get("candidates", [])}
    added = [c for c in curr.get("candidates", []) if c["id"] not in prev_ids]
    total_count = curr.get("totalCount", len(curr.get("candidates", [])))

    if not added:
        print("前回コミットから新規追加された候補予定者はありません。")
        return

    print(f"=== 新規追加 {len(added)}名 まとめX紹介文 ===\n")
    print(build_x_summary_post(added, total_count))


if __name__ == "__main__":
    main()
