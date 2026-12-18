# -*- coding: utf-8 -*-
from pathlib import Path

ALL = Path(__file__).resolve().parents[1] / "src/data/shijiesaiData/all.ts"
text = ALL.read_text(encoding="utf-8")
# only rename JSON field key, not player names containing 氪金
count = text.count('"kedu":')
text2 = text.replace('"kedu":', '"zhanli":')
text2 = text2.replace(
    "AInfo：代表A/左边选手、其中name：选手名称、kedu：选手氪金度（旧届）、zhanli：战力=Excel战力*10000（14届起）、hero：选手英雄池其中是英雄id",
    "AInfo：代表A/左边选手、其中name：选手名称、zhanli：战力（14届起为Excel战力*10000，旧届为原氪金度数值）、hero：选手英雄池其中是英雄id",
)
text2 = text2.replace(
    "BInfo：代表B/右边选手、其中name：选手名称、kedu：选手氪金度（旧届）、zhanli：战力（14届起）、hero：选手英雄池其中是英雄id",
    "BInfo：代表B/右边选手、其中name：选手名称、zhanli：战力、hero：选手英雄池其中是英雄id",
)
# fallback if previous comment replace didn't match
text2 = text2.replace("kedu：选手氪金度越高代表氪金度越高", "zhanli：战力")
ALL.write_text(text2, encoding="utf-8")
print("replaced fields", count, "remaining kedu keys", text2.count('"kedu":'))
