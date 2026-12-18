<template>
    <div class="page">
        <div class="toolbar">
            <h1 class="title">第{{ gameType }}届世界赛</h1>
            <div class="actions">
                <a-button type="primary" :disabled="gameType != '14'" @click="add">新增对局</a-button>
                <a-button type="primary" danger @click="analysis">数据分析</a-button>
                <a-button @click="goBack">返回</a-button>
            </div>
        </div>
        <div class="table-wrap">
            <MyTabel
                :columnsData="columns"
                :dataSource="data"
                :rowClass="true"
                :loading="tableLoading"
                :scrollX="false"
                :pagination="{ pageSize, currentPage, total }"
                @detail="showModal"
                @edit="showModal"
                @delete="deleteOk"
                @change-page="changePage"
            />
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref, onMounted } from "vue";
import { message } from "ant-design-vue";
import { zhanquList, changciList } from "@/utils/func";
import { shijiesaiData } from "@/data/shijiesaiData/all";
import router from "@/router";
import MyTabel from "@/components/table.vue";
import { isSuperAdmin } from "@/utils/admin";

const gameType = sessionStorage.getItem("gameType");
const isAdmin = isSuperAdmin();
const tableLoading = ref(false);
const currentPage = ref(1);
const pageSize = ref(999);
const total = ref(0);
const data = ref<any[]>([]);

const columns = [
    { title: "战区", dataIndex: "zhanqu", key: "zhanqu", ellipsis: true, minWidth: 96 },
    { title: "场次", dataIndex: "changci", key: "changci", ellipsis: true, minWidth: 120 },
    {
        title: "操作",
        key: "action",
        list: isAdmin ? ["detail", "edit", "delete"] : ["detail"],
        width: isAdmin ? 160 : 72,
        align: "center"
    }
];

function mapMatch(e: any, gt: number) {
    const zhanquNo = Math.floor(e.no / 100) * 100 - (gt - 7) * 10000;
    const changciNo = e.no % 100;
    return {
        ...e,
        zhanqu: zhanquList.find((v) => v.value == zhanquNo)?.label,
        changci: changciList.find((v) => v.value == changciNo)?.label
    };
}

function getList() {
    tableLoading.value = true;
    try {
        const gt = parseInt(gameType as string);
        const list = shijiesaiData
            .filter((e: any) => Math.floor(e.no / 10000) === gt)
            .map((e: any) => mapMatch(e, gt));
        total.value = list.length;
        data.value = list;
    } finally {
        tableLoading.value = false;
    }
}

function goBack() {
    router.push("/gameMenu");
}

function add() {
    window.open("#/gameAdd", "_blank");
}

function showModal(type: number, record: any) {
    sessionStorage.setItem("changciInfo", JSON.stringify(record));
    if (type == 3) window.open("#/gameDetail", "_blank");
    else if (type == 2) window.open("#/gameUpdate", "_blank");
}

function changePage(page: number, size: number) {
    pageSize.value = size;
    currentPage.value = page;
    getList();
}

function deleteOk(id: number) {
    // 列表数据来自本地 all.ts，删除仅影响当前页展示；永久删除请改源文件
    data.value = data.value.filter((e) => e.id !== id);
    total.value = data.value.length;
    message.success("已从当前列表移除（本地静态数据）");
}

function analysis() {
    router.push("/gameAnalysisList");
}

onMounted(() => {
    getList();
});
</script>

<style lang="less" scoped>
.page {
    min-height: 100%;
    padding: 12px;
    box-sizing: border-box;
    background: #f5f6f8;
    overflow-x: hidden;
}

.toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 12px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1f2937;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.table-wrap {
    width: 100%;
    max-width: 100%;
    min-width: 0;
}

@media (min-width: 768px) {
    .page {
        padding: 16px 20px;
        max-width: 960px;
        margin: 0 auto;
    }
}
</style>
