# -*- coding: utf-8 -*-
"""验证 14 届各战区 4强(05/06)是否由 8强(01-04)晋级选手组成。"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
text = (ROOT / "src/data/shijiesaiData/14.ts").read_text(encoding="utf-8")
rows = json.loads(re.search(r"=\s*(\[[\s\S]*\])\s*$", text).group(1))


def series_winner(match):
    """以 A 视角 shengfuList 计分：1/3 算 A 局，2/4 算 B 局；0 忽略。"""
    a = b = 0
    for x in match["shengfuList"]:
        if x in (1, 3):
            a += 1
        elif x in (2, 4):
            b += 1
    if a > b:
        return match["AInfo"]["name"], "A", a, b
    if b > a:
        return match["BInfo"]["name"], "B", a, b
    return None, "tie", a, b


by_zone = {}
for r in rows:
    no = int(r["no"])
    zone = (no % 10000) // 100
    rnd = no % 100
    by_zone.setdefault(zone, {})[rnd] = r

ok_all = True
for zone in range(1, 9):
    print(f"\n===== 战区 {zone} =====")
    z = by_zone.get(zone, {})
    winners = {}
    for rnd in (1, 2, 3, 4):
        m = z.get(rnd)
        if not m:
            print(f"  缺 0{rnd}")
            ok_all = False
            continue
        name, side, a, b = series_winner(m)
        winners[rnd] = name
        print(
            f"  0{rnd} {m['AInfo']['name']} vs {m['BInfo']['name']} "
            f"score {a}-{b} => 晋级 {name} ({side})"
        )

    expected_05 = (winners.get(1), winners.get(2))
    expected_06 = (winners.get(3), winners.get(4))

    for rnd, expected in ((5, expected_05), (6, expected_06)):
        m = z.get(rnd)
        if not m:
            print(f"  缺 0{rnd}")
            ok_all = False
            continue
        actual = (m["AInfo"]["name"], m["BInfo"]["name"])
        # 允许左右对调也算同一场，但按数据约定 A=上/左、B=下/右，应严格一致
        strict = actual == expected
        swapped = actual == (expected[1], expected[0])
        if strict:
            mark = "OK"
        elif swapped:
            mark = "左右对调"
            ok_all = False
        else:
            mark = "不匹配"
            ok_all = False
        print(
            f"  0{rnd} 实际: {actual[0]} vs {actual[1]}\n"
            f"       期望: {expected[0]} vs {expected[1]}  => {mark}"
        )

print("\n========")
print("全部通过" if ok_all else "存在问题，见上方")
