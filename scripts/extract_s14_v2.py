# -*- coding: utf-8 -*-
"""从 Excel(2) 更新 14.ts，并同步 all.ts 中第14届数据。"""
import json
import re
from pathlib import Path

import openpyxl

ROOT = Path(__file__).resolve().parents[1]
XLSX = ROOT / "src/data/shijiesaiData/14届世界赛8星域8强数据(2).xlsx"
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
    """战况可为 '1,2,1' 或整段数字 112111，统一拆成 list[int]。"""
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
    # 去掉可能的小数尾巴
    if re.fullmatch(r"\d+\.0+", s):
        s = s.split(".")[0]
    if s.isdigit():
        return [int(ch) for ch in s]
    raise ValueError(f"无法解析战况: {val!r}")


def to_zhanli(power):
    if power is None or power == "":
        return 0
    return int(float(power) * 10000)


def build_rows():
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

    # 沿用现有 14.ts 的起始 id（若无则从 all 最大 id+1）
    start_id = 745
    if OUT14.exists():
        m = re.search(r'"id":\s*(\d+)', OUT14.read_text(encoding="utf-8"))
        if m:
            start_id = int(m.group(1))

    rows = []
    next_id = start_id
    for zone in range(1, 9):
        players = by_zone[zone]
        if len(players) != 8:
            raise SystemExit(f"zone {zone} expected 8 players, got {len(players)}")
        for i in range(0, 8, 2):
            match_no = i // 2 + 1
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
                    # 对局战况以左边 A 视角为准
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
    # 去掉已有第14届记录，再追加
    # 用简单策略：解析整个数组太重，改为正则删除 no 为 14xxxx 的对象块较危险
    # 这里直接用 JS 风格：找到第一个 "no": 14 开头的对象起切到结尾前替换
    marker = re.search(r',\s*\{\s*"id":\s*\d+,\s*"no":\s*14\d{4}', text)
    if not marker:
        # 尝试无前置逗号（若正好是首条，不太可能）
        marker = re.search(r'\{\s*"id":\s*\d+,\s*"no":\s*14\d{4}', text)
        if not marker:
            # 追加在结尾 ] 前
            insert = ",\n" + ",\n".join(json.dumps(r, ensure_ascii=False, indent=4) for r in rows)
            # indent objects one more level to match file? all.ts uses 4 spaces for objects in array
            # rebuild with proper indentation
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
    # 若匹配带前置逗号，从逗号开始删
    prefix = text[:start].rstrip()
    chunk = ",\n".join(
        "    " + json.dumps(r, ensure_ascii=False, indent=4).replace("\n", "\n    ")
        for r in rows
    )
    text = prefix + ",\n" + chunk + "\n]\n"
    ALL.write_text(text, encoding="utf-8")
    print("replaced s14 in all.ts")


def main():
    rows = build_rows()
    print("sample", rows[0])
    print("sample last", rows[-1])
    write_14(rows)
    sync_all(rows)


if __name__ == "__main__":
    main()
