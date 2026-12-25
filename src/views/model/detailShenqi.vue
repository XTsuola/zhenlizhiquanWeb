<template>
    <div class="detail" :class="qualityToneClass">
        <div class="detail-head">
            <h3 class="name">{{ prop.detailData.name }}</h3>
            <div class="level-actions">
                <a-button size="small" :disabled="nowlevel == 0" @click="nowlevel--">上一级</a-button>
                <a-button size="small" :disabled="nowlevel >= maxLevel" @click="nowlevel++">下一级</a-button>
            </div>
        </div>
        <div class="detail-body">
            <div class="row">
                <div class="label">种族</div>
                <div class="value">{{ zhenyinList[prop.detailData.zhenyin - 1] || "-" }}</div>
            </div>
            <div class="row">
                <div class="label">星级</div>
                <div class="value">
                    <span class="strong">{{ nowlevel + 1 }}</span>
                </div>
            </div>
            <div class="row">
                <div class="label">图片</div>
                <div class="value">
                    <div class="avatar-wrap">
                        <img class="avatar" :src="prop.detailData.img" :alt="prop.detailData.name" />
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="label">效果描述</div>
                <div class="value">
                    <div class="effect">
                        <template v-for="(part, i) in effectParts" :key="'e-' + i">
                            <a v-if="part.link" href="javascript:;" class="summon-link"
                                @click.prevent="openSummon(part)">{{ part.text }}</a>
                            <template v-else>{{ part.text }}</template>
                        </template>
                    </div>
                </div>
            </div>
            <a-modal v-model:open="summonVisible" destroyOnClose title="召唤详情" :maskClosable="false"
                :width="isNarrow ? '92%' : 520" centered :zIndex="1100 + summonStack">
                <DetailCard v-if="summonVisible && summonDetail" :detailData="summonDetail" :level="summonLevel"
                    :hideGrade="true" :enableSummons="true" />
                <template #footer>
                    <a-button @click="summonVisible = false">关闭</a-button>
                </template>
            </a-modal>
            <div class="row">
                <div class="label">被动加成</div>
                <div class="value">
                    <div class="effect">{{ prop.detailData.bonus || "-" }}</div>
                </div>
            </div>
            <div class="row">
                <div class="label">战力加成</div>
                <div class="value">
                    <span class="strong strong--atk">{{ getZhanli(prop.detailData.quality) }}</span>
                </div>
            </div>
            <div class="row">
                <div class="label">神器类型</div>
                <div class="value">{{ prop.detailData.type == 1 ? "武器" : "宝物" }}</div>
            </div>
            <div class="row row--last">
                <div class="label">神器品质</div>
                <div class="value">
                    <a-tag :color="getQualityColor(prop.detailData.quality)">
                        {{ getQualityName(prop.detailData.quality) }}
                    </a-tag>
                </div>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, defineAsyncComponent } from "vue";
import { zhenyinList } from "@/utils/func";
import { blueList, purpleList, goldList } from "@/data/shenqiData/zhanli";

const DetailCard = defineAsyncComponent(() => import("./detailCard.vue"));
const IMG_PREFIX = import.meta.env.VITE_APP_BASE_URL + "cardImg";
let cardMapPromise: Promise<Map<number, any>> | null = null;

function loadCardMap() {
    if (!cardMapPromise) {
        cardMapPromise = import("@/data/cardData/card_new").then((mod: any) => {
            const list = mod.default ?? mod;
            const map = new Map<number, any>();
            if (Array.isArray(list)) {
                for (const card of list) map.set(Number(card.id), card);
            }
            return map;
        });
    }
    return cardMapPromise;
}

const prop = defineProps<{
    detailData: any;
}>();
const isNarrow = ref(typeof window !== "undefined" ? window.innerWidth < 576 : false);
const nowlevel = ref(14);
const maxLevel = computed(() => Math.max((prop.detailData?.data?.length || 1) - 1, 0));
const currentLevelData = computed(() => {
    const list = prop.detailData?.data;
    if (!list?.length) return null;
    return list[Math.min(nowlevel.value, list.length - 1)];
});
type EffectPart = { text: string; link?: boolean; id?: number; lv?: number };
function parseEffectParts(effect: string, summons: any[]): EffectPart[] {
    const parts: EffectPart[] = [];
    const re = /【([^】]+)】/g;
    let last = 0;
    let summonIdx = 0;
    let lastSummon: any = null;
    let match: RegExpExecArray | null;
    while ((match = re.exec(effect))) {
        if (match.index > last) parts.push({ text: effect.slice(last, match.index) });
        const inner = match[1];
        if (inner.includes("-lv")) {
            const lvFromText = Number((inner.match(/-lv(\d+)/) || [])[1]);
            let summon = summons[summonIdx];
            if (Array.isArray(summon) && summon.length === 1 && Array.isArray(summon[0])) summon = summon[0];
            if (Array.isArray(summon) && summon.length >= 2 && !Array.isArray(summon[0])) {
                lastSummon = summon;
                summonIdx++;
            } else if (Array.isArray(lastSummon) && lastSummon.length >= 2 && Number(lastSummon[1]) === lvFromText) {
                summon = lastSummon;
            }
            if (Array.isArray(summon) && summon.length >= 2) {
                parts.push({
                    text: match[0],
                    link: true,
                    id: Number(summon[0]),
                    lv: Number(summon[1])
                });
            } else {
                parts.push({ text: match[0] });
            }
        } else {
            parts.push({ text: match[0] });
        }
        last = match.index + match[0].length;
    }
    if (last < effect.length) parts.push({ text: effect.slice(last) });
    return parts.length ? parts : [{ text: effect }];
}
const effectParts = computed<EffectPart[]>(() => {
    const effect = String(currentLevelData.value?.effect || "-");
    const summons = Array.isArray(currentLevelData.value?.summons) ? currentLevelData.value.summons : [];
    return parseEffectParts(effect, summons);
});
const summonVisible = ref(false);
const summonDetail = ref<any>(null);
const summonLevel = ref<number | undefined>(undefined);
const summonStack = ref(0);

async function openSummon(part: EffectPart) {
    if (!part.link || part.id == null) return;
    const map = await loadCardMap();
    const card = map.get(Number(part.id));
    if (!card) return;
    summonDetail.value = {
        id: card.id,
        name: card.name,
        zhenyin: card.zhenyin,
        quality: card.quality,
        cost: card.cost,
        type: card.type,
        img: IMG_PREFIX + card.img,
        grade: "",
        data: card.data
    };
    summonLevel.value = Number(part.lv) || 1;
    summonStack.value += 1;
    summonVisible.value = true;
}
const qualityToneClass = computed(() => {
    const q = Number(prop.detailData.quality);
    if (q === 3) return "tone-orange";
    if (q === 2) return "tone-purple";
    if (q === 1) return "tone-blue";
    return "";
});
const qualityColorList = [
    { label: "橙色", value: 3, color: "orange" },
    { label: "紫色", value: 2, color: "purple" },
    { label: "蓝色", value: 1, color: "blue" }
];

function getZhanli(quality: number) {
    let zhanli = 0;
    if (quality == 1) zhanli = blueList[nowlevel.value]?.value || 0;
    else if (quality == 2) zhanli = purpleList[nowlevel.value]?.value || 0;
    else if (quality == 3) zhanli = goldList[nowlevel.value]?.value || 0;
    return zhanli > 10000 ? zhanli / 10000 + "万" : zhanli;
}

function getQualityName(quality: number) {
    return qualityColorList.find((e) => e.value == quality)?.label || "-";
}

function getQualityColor(quality: number) {
    return qualityColorList.find((e) => e.value == quality)?.color || "#cccccc";
}

watch(
    () => prop.detailData?.name,
    () => { nowlevel.value = Math.min(14, maxLevel.value); },
    { immediate: true }
);

function onResize() {
    isNarrow.value = window.innerWidth < 576;
}

onMounted(() => {
    onResize();
    window.addEventListener("resize", onResize);
});

onBeforeUnmount(() => {
    window.removeEventListener("resize", onResize);
});
</script>

<style lang="less" scoped>
.detail {
    --accent: #5a8fc0;
    --line: color-mix(in srgb, var(--accent) 18%, #e8ebf0);
    --line-soft: color-mix(in srgb, var(--accent) 10%, #eef1f5);
    border: 1px solid var(--line);
    border-radius: 12px;
    overflow: hidden;
    background: #fff;
    box-shadow:
        0 0 0 1px color-mix(in srgb, var(--accent) 8%, transparent),
        0 2px 10px rgba(15, 23, 42, 0.04);
    border-left: 3px solid var(--accent);

    &.tone-blue {
        --accent: #4f9bc4;
    }

    &.tone-purple {
        --accent: #8e488e;
    }

    &.tone-orange {
        --accent: #e67e22;
    }
}

.detail-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 13px 14px;
    background: linear-gradient(135deg, color-mix(in srgb, var(--accent) 12%, #f8fafc), #f3f6f9 55%, #eef2f6);
    border-bottom: 1px solid var(--line);
}

.name {
    margin: 0;
    font-size: 1.05rem;
    font-weight: 700;
    color: #1f2937;
    word-break: break-all;
    min-width: 0;
    letter-spacing: 0.01em;
}

.level-actions {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
}

.row {
    display: grid;
    grid-template-columns: 84px 1fr;
    border-bottom: 1px solid var(--line-soft);
    min-height: 44px;
    transition: background 0.15s ease;

    &:hover {
        background: color-mix(in srgb, var(--accent) 4%, #fff);
    }

    &--last {
        border-bottom: none;
    }
}

.label {
    padding: 10px 12px;
    background: color-mix(in srgb, var(--accent) 6%, #fafbfc);
    border-right: 1px solid var(--line-soft);
    color: #6b7280;
    font-size: 13px;
    font-weight: 500;
    display: flex;
    align-items: center;
}

.value {
    padding: 10px 12px;
    color: #1f2937;
    font-size: 13px;
    display: flex;
    align-items: center;
    min-width: 0;
    word-break: break-word;
}

.strong {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    font-size: 15px;
    color: #1f2937;

    &--atk {
        color: #4f9bc4;
    }
}

.effect {
    width: 100%;
    line-height: 1.6;
    white-space: pre-wrap;
    padding: 8px 10px;
    border-radius: 8px;
    background: linear-gradient(180deg, #f8fafc, #f3f6f9);
    border: 1px solid var(--line-soft);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7);
    color: #374151;
}

.summon-link {
    color: #2563eb;
    font-weight: 600;
    text-decoration: underline;
    cursor: pointer;
}

.avatar-wrap {
    padding: 2px;
    border-radius: 10px;
    background: linear-gradient(145deg,
            color-mix(in srgb, var(--accent) 70%, #fff),
            #fff 42%,
            color-mix(in srgb, var(--accent) 45%, #dbe3ea));
    box-shadow:
        0 0 0 1px color-mix(in srgb, var(--accent) 20%, transparent),
        0 2px 8px color-mix(in srgb, var(--accent) 18%, transparent);
}

.avatar {
    width: 70px;
    height: 70px;
    border-radius: 8px;
    object-fit: cover;
    border: none;
    display: block;
    background: #fff;
}

@media (max-width: 420px) {
    .detail-head {
        flex-wrap: wrap;
    }

    .row {
        grid-template-columns: 72px 1fr;
    }

    .label,
    .value {
        padding: 9px 10px;
        font-size: 12px;
    }
}
</style>
