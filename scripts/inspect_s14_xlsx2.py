# -*- coding: utf-8 -*-
import openpyxl
from pathlib import Path

p = Path(__file__).resolve().parents[1] / "src/data/shijiesaiData/14届世界赛8星域8强数据(2).xlsx"
wb = openpyxl.load_workbook(p, data_only=True)
ws = wb[wb.sheetnames[0]]
print("sheet", wb.sheetnames[0], "rows", ws.max_row, "cols", ws.max_column)
for r in range(1, min(ws.max_row, 20) + 1):
    vals = [ws.cell(r, c).value for c in range(1, ws.max_column + 1)]
    print(r, vals)
print("---tail---")
for r in range(max(2, ws.max_row - 8), ws.max_row + 1):
    vals = [ws.cell(r, c).value for c in range(1, ws.max_column + 1)]
    print(r, vals)
