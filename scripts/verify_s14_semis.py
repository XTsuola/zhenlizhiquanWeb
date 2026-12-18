# -*- coding: utf-8 -*-
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
text = (ROOT / "src/data/shijiesaiData/14.ts").read_text(encoding="utf-8")
rows = json.loads(re.search(r"=\s*(\[[\s\S]*\])\s*$", text).group(1))
nos = [r["no"] for r in rows]
ids = [r["id"] for r in rows]
print("count", len(rows))
print("ids", ids[0], "..", ids[-1], "seq", ids == list(range(ids[0], ids[0] + len(ids))))
print("sorted", nos == sorted(nos))
semis = [r for r in rows if r["no"] % 100 in (5, 6)]
print("semis", len(semis), [r["no"] for r in semis])
print("first semi", semis[0])
print("last semi", semis[-1])
# spot check zone1: 8强 then 4强 interleaved by no
for r in rows:
    if r["no"] // 100 == 1401:
        print(r["id"], r["no"], r["AInfo"]["name"], "vs", r["BInfo"]["name"])

all_text = (ROOT / "src/data/shijiesaiData/all.ts").read_text(encoding="utf-8")
all_nos = [int(x) for x in re.findall(r'"no":\s*(14\d{4})', all_text)]
print("all s14", len(all_nos), "tail", all_nos[-3:], "140105", 140105 in all_nos, "140806", 140806 in all_nos)
print("14.ts nos == all.ts", nos == all_nos)
