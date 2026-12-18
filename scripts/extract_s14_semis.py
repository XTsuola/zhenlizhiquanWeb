# -*- coding: utf-8 -*-
"""从 4强 Excel 追加到 14.ts，并同步 all.ts 中第14届数据。"""
import json
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
XLSX = ROOT / "src/data/shijiesaiData/14届世界赛8星域4强数据.xlsx"
OUT14 = ROOT / "src/data/shijiesaiData/14.ts"
ALL = ROOT / "src/data/shijiesaiData/all.ts"

HERO_NAME_BY_ID = {
    1: "百花歌者·熙",
    2: "狮王魂伴·查查",
    3: "明光圣母·伊萝莲",
    4: "死亡使者·蔻维克斯",
    5: "海之王女·莎尔玛",
    6: "狂兽魔尊·格拉塔娜",
    7: "No.0·空无",
    8: "月之枪·玉",
    9: "万物灵母·白处尊",
    10: "影弑·辛克斯",
    11: "咒法巨匠·格纳罗尔",
    12: "深渊苦痛·尤瑞艾莉",
    13: "百兽之王·格洛兰德",
    14: "凛冬女妖·瑟芮蕾",
    15: "帝国之盾·阿卡德",
    16: "万物宗师·洛",
    17: "掠夺者·摩根",
    18: "冰原狼人·赛可",
    19: "烈焰疾风·希拉",
    20: "鲜血伯爵·弗拉德三世",
    21: "诡谋术师·戴蒙",
    22: "极电剑·迅",
    23: "绝望之刃·列拉金",
    24: "术法秘使·朱贝",
    25: "烈焰领主·伊格纳",
    26: "残冬哀嚎·海佛烈克",
    27: "典狱长·萨卡斯特",
    28: "独眼王·布隆",
    29: "掠夺者·亚芬戴克斯",
    30: "生命工匠·布朗蒙多",
    31: "安黛因",
    32: "喵喵",
    33: "玉龙将军·冽",
    34: "守秘人·阿斯塔拉",
    35: "冬岛先祖·尤克",
    36: "泰山守卫·梅",
    37: "魔法教授·塞莱斯塔",
    38: "海湾领主·萨维丽娅",
    39: "走私船长·鲍维乌斯",
    40: "兽化战士·丹巴瓦尔",
    41: "血色先锋·瓦斯兰",
    42: "霜之痕·赛娜",
}
NAME_TO_ID = {v: k for k, v in HERO_NAME_BY_ID.items()}


def norm_name(s) -> str:
    return str(s or "").strip()


def hero_ids(names):
    ids = []
    missing = []
    for n in names:
        key = norm_name(n)
        hid = NAME_TO_ID.get(key)
        if hid is None:
            missing.append(key)
            ids.append(0)
        else:
            ids.append(hid)
    return ids, missing


def parse_shengfu(val):
    if val is None or val == "":
        return [0]
    if isinstance(val, float):
        if val.is_integer():
            val = int(val)
        else:
            val = str(val)
    s = str(val).strip()
    if "," in s or "，" in s:
        parts = re.split(r"[,，]", s)
        return [int(p.strip()) for p in parts if p.strip() != ""]
    if re.fullmatch(r"\d+\.0+", s):
        s = s.split(".")[0]
    if s.isdigit():
        return [int(ch) for ch in s]
    raise ValueError(f"无法解析战况: {val!r}")


def to_zhanli(power):
    if power is None or power == "":
        return 0
    return int(float(power) * 10000)


def load_existing_14():
    text = OUT14.read_text(encoding="utf-8")
    m = re.search(r"export const shijiesai14Data\s*=\s*(\[[\s\S]*\])\s*;?\s*$", text)
    if not m:
        raise SystemExit("cannot parse 14.ts")
    return json.loads(m.group(1))


def build_semi_rows(start_id: int):
    wb = openpyxl.load_workbook(XLSX, data_only=True)
    ws = wb[wb.sheetnames[0]]
    by_zone = {i: [] for i in range(1, 9)}
    missing_all = []

    for r in range(2, ws.max_row + 1):
        zone = ws.cell(r, 1).value
        name = ws.cell(r, 2).value
        power = ws.cell(r, 3).value
        heroes = [ws.cell(r, c).value for c in range(4, 8)]
        status = ws.cell(r, 8).value
        if zone is None or name is None:
            continue
        zone = int(zone)
        hids, missing = hero_ids(heroes)
        if missing:
            missing_all.append((r, name, missing))
        by_zone[zone].append(
            {
                "name": norm_name(name),
                "zhanli": to_zhanli(power),
                "hero": hids,
                "shengfuList": parse_shengfu(status),
            }
        )

    if missing_all:
        print("MISSING", missing_all)
        raise SystemExit("hero mapping failed")

    rows = []
    next_id = start_id
    for zone in range(1, 9):
        players = by_zone[zone]
        if len(players) != 4:
            raise SystemExit(f"zone {zone} expected 4 players, got {len(players)}")
        for i in range(0, 4, 2):
            # 4强：05 / 06
            match_no = 5 + i // 2
            no = 14 * 10000 + zone * 100 + match_no
            a = players[i]
            b = players[i + 1]
            rows.append(
                {
                    "id": next_id,
                    "no": no,
                    "AInfo": {
                        "name": a["name"],
                        "zhanli": a["zhanli"],
                        "hero": a["hero"],
                    },
                    "BInfo": {
                        "name": b["name"],
                        "zhanli": b["zhanli"],
                        "hero": b["hero"],
                    },
                    "shengfuList": a["shengfuList"],
                }
            )
            next_id += 1
    return rows


def write_14(rows):
    body = json.dumps(rows, ensure_ascii=False, indent=4)
    OUT14.write_text("export const shijiesai14Data = " + body + "\n", encoding="utf-8")
    print("wrote", OUT14, "count", len(rows))


def sync_all(rows):
    text = ALL.read_text(encoding="utf-8")
    marker = re.search(r',\s*\{\s*"id":\s*\d+,\s*"no":\s*14\d{4}', text)
    if not marker:
        marker = re.search(r'\{\s*"id":\s*\d+,\s*"no":\s*14\d{4}', text)
        if not marker:
            chunk = ",\n".join(
                "    " + json.dumps(r, ensure_ascii=False, indent=4).replace("\n", "\n    ")
                for r in rows
            )
            text = text.rstrip()
            if not text.endswith("]"):
                raise SystemExit("all.ts unexpected ending")
            text = text[:-1].rstrip()
            if not text.endswith(","):
                text += ","
            text = text + "\n" + chunk + "\n]\n"
            ALL.write_text(text, encoding="utf-8")
            print("appended s14 to all.ts")
            return

    start = marker.start()
    prefix = text[:start].rstrip()
    chunk = ",\n".join(
        "    " + json.dumps(r, ensure_ascii=False, indent=4).replace("\n", "\n    ")
        for r in rows
    )
    text = prefix + ",\n" + chunk + "\n]\n"
    ALL.write_text(text, encoding="utf-8")
    print("replaced s14 in all.ts")


def main():
    existing = load_existing_14()
    # 去掉已有 4强（尾号 05/06），保留 8强 01-04
    keep = [r for r in existing if int(r["no"]) % 100 <= 4]
    start_id = max(int(r["id"]) for r in keep) + 1 if keep else 745
    semis = build_semi_rows(start_id)
    rows = sorted(keep + semis, key=lambda r: int(r["no"]))
    # 按 no 排序后重排 id，保证顺序连续
    base = min(int(r["id"]) for r in keep) if keep else start_id
    for i, r in enumerate(rows):
        r["id"] = base + i

    print("8强", len(keep), "4强", len(semis), "total", len(rows))
    print("sample semi", semis[0])
    print("last", rows[-1])
    write_14(rows)
    sync_all(rows)


if __name__ == "__main__":
    main()
