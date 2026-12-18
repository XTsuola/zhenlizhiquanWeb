# -*- coding: utf-8 -*-
import json
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
XLSX = ROOT / "src/data/shijiesaiData/14届世界赛8星域8强数据.xlsx"
OUT = ROOT / "src/data/shijiesaiData/14.ts"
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


def norm_name(s: str) -> str:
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


def main():
    all_text = ALL.read_text(encoding="utf-8")
    ids = [int(x) for x in re.findall(r'"id":\s*(\d+)', all_text)]
    start_id = max(ids) + 1 if ids else 1
    print("start_id", start_id)

    wb = openpyxl.load_workbook(XLSX, data_only=True)
    ws = wb["Sheet1"]
    by_zone = {i: [] for i in range(1, 9)}
    all_missing = []

    for r in range(2, ws.max_row + 1):
        zone = ws.cell(r, 1).value
        name = ws.cell(r, 2).value
        heroes = [ws.cell(r, c).value for c in range(4, 8)]
        if zone is None or name is None:
            continue
        zone = int(zone)
        hids, missing = hero_ids(heroes)
        if missing:
            all_missing.append((r, name, missing))
        by_zone[zone].append({"name": norm_name(name), "hero": hids})

    rows = []
    next_id = start_id
    for zone in range(1, 9):
        players = by_zone[zone]
        if len(players) != 8:
            raise SystemExit(f"zone {zone} expected 8 players, got {len(players)}")
        for i in range(0, 8, 2):
            match_no = i // 2 + 1  # 1-4
            no = 14 * 10000 + zone * 100 + match_no
            a = players[i]
            b = players[i + 1]
            rows.append(
                {
                    "id": next_id,
                    "no": no,
                    "AInfo": {"name": a["name"], "kedu": 0, "hero": a["hero"]},
                    "BInfo": {"name": b["name"], "kedu": 0, "hero": b["hero"]},
                    "shengfuList": [0],
                }
            )
            next_id += 1

    if all_missing:
        print("MISSING HEROES:")
        for item in all_missing:
            print(item)
        raise SystemExit("hero name mapping failed")

    body = json.dumps(rows, ensure_ascii=False, indent=4)
    # match existing style: const export
    out = "export const shijiesai14Data = " + body + "\n"
    OUT.write_text(out, encoding="utf-8")
    print("wrote", OUT, "matches", len(rows))
    print("first", rows[0])
    print("last", rows[-1])


if __name__ == "__main__":
    main()
