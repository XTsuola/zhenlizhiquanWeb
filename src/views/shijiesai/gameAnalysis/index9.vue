<template>
    <div class="page">
        <div class="toolbar">
            <div class="toolbar-main">
                <h1 class="title">第{{ title }}届—选手战力排名</h1>
                <span class="hint">仅统计 8 强（场次 01-04）</span>
            </div>
            <a-button size="small" @click="goBack">返回</a-button>
        </div>

        <a-spin :spinning="loading">
            <div v-if="!rows.length" class="empty">暂无 8 强选手数据</div>
            <div v-else class="rank-list">
                <div v-for="item in rows" :key="item.key" class="rank-row">
                    <div class="rank" :class="{ top: item.rank <= 3 }">{{ item.rank }}</div>
                    <div class="meta">
                        <div class="name">{{ item.name }}</div>
                        <div class="sub">{{ item.zoneLabel }} · {{ item.side }}</div>
                    </div>
                    <div class="power">
                        <span class="power-num">{{ formatZhanli(item.zhanli) }}</span>
                    </div>
                </div>
            </div>
        </a-spin>
    </div>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { zhanquList } from "@/utils/func";
import { shijiesaiData } from "@/data/shijiesaiData/all";
import router from "@/router";

type RankRow = {
    key: string;
    rank: number;
    name: string;
    zhanli: number;
    side: string;
    zoneLabel: string;
};

const gameType = sessionStorage.getItem("gameType");
const title = ref(gameType || "-");
const loading = ref(false);
const rows = ref<RankRow[]>([]);

function zoneLabelOf(no: number, gt: number) {
    const zhanquNo = Math.floor(no / 100) * 100 - (gt - 7) * 10000;
    return zhanquList.find((v) => v.value == zhanquNo)?.label || `战区${Math.floor((no % 10000) / 100)}`;
}

function formatZhanli(v: number) {
    if (v == null || Number.isNaN(v)) return "-";
    // 14届起存的是 Excel战力*10000；旧届为个位数档位
    if (v < 10000) return String(v);
    if (v >= 1e8) {
        const yi = v / 1e8;
        const text = yi >= 10 ? yi.toFixed(0) : yi.toFixed(2).replace(/\.?0+$/, "");
        return `${text}亿`;
    }
    return `${(v / 1e4).toLocaleString("zh-CN", { maximumFractionDigits: 0 })}万`;
}

function buildRows() {
    const gt = parseInt(gameType || "0", 10);
    const matches = shijiesaiData.filter((e: any) => {
        const season = Math.floor(e.no / 10000);
        const round = e.no % 100;
        return season === gt && round >= 1 && round <= 4;
    });

    const map = new Map<string, RankRow>();
    for (const m of matches) {
        const zoneLabel = zoneLabelOf(m.no, gt);
        const sides: Array<{ side: string; info: any }> = [
            { side: "左", info: m.AInfo },
            { side: "右", info: m.BInfo }
        ];
        for (const { side, info } of sides) {
            if (!info?.name) continue;
            const zhanli = Number(info.zhanli) || 0;
            const key = `${info.name}__${m.no}__${side}`;
            const prev = map.get(key);
            if (!prev || zhanli > prev.zhanli) {
                map.set(key, {
                    key,
                    rank: 0,
                    name: info.name,
                    zhanli,
                    side,
                    zoneLabel
                });
            }
        }
    }

    // 同名选手只保留最高战力一条（8强一般每人一场）
    const byName = new Map<string, RankRow>();
    for (const row of map.values()) {
        const prev = byName.get(row.name);
        if (!prev || row.zhanli > prev.zhanli) byName.set(row.name, row);
    }

    const sorted = [...byName.values()].sort(
        (a, b) => b.zhanli - a.zhanli || a.name.localeCompare(b.name, "zh")
    );
    rows.value = sorted.map((item, idx) => ({ ...item, rank: idx + 1 }));
}

function goBack() {
    router.go(-1);
}

onMounted(() => {
    loading.value = true;
    try {
        buildRows();
    } finally {
        loading.value = false;
    }
});
</script>

<style lang="less" scoped>
.page {
    min-height: 100%;
    padding: 12px;
    box-sizing: border-box;
    background: #f5f6f8;
}

.toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 12px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.toolbar-main {
    min-width: 0;
}

.title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1f2937;
}

.hint {
    display: block;
    margin-top: 4px;
    font-size: 12px;
    color: #94a3b8;
}

.empty {
    padding: 28px 12px;
    text-align: center;
    color: #94a3b8;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
}

.rank-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.rank-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.rank {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: #e2e8f0;
    color: #475569;
    font-size: 13px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;

    &.top {
        background: #2563eb;
        color: #fff;
    }
}

.meta {
    min-width: 0;
    flex: 1;
}

.name {
    font-size: 0.95rem;
    font-weight: 650;
    color: #1f2937;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.sub {
    margin-top: 2px;
    font-size: 12px;
    color: #94a3b8;
}

.power {
    text-align: right;
    flex-shrink: 0;
}

.power-num {
    display: block;
    font-size: 1rem;
    font-weight: 700;
    color: #2563eb;
}

@media (min-width: 768px) {
    .page {
        padding: 16px 20px;
        max-width: 720px;
        margin: 0 auto;
    }
}
</style>
