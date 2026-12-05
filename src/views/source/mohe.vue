<template>
    <div class="page">
        <div class="toolbar">
            <div class="toolbar-text">
                <h1 class="title">{{ current ? current.name : "魔盒通关阵容" }}</h1>
                <p v-if="!current" class="subtitle">
                    {{ canManage ? "管理端可上传 / 删除通关图" : "按通关次数排序" }}
                </p>
            </div>
            <div class="actions">
                <a-button v-if="current" @click="backToList">返回列表</a-button>
                <a-button @click="goBack">返回</a-button>
            </div>
        </div>

        <a-spin :spinning="loading">
            <template v-if="!current">
                <div v-if="heroes.length" class="hero-list">
                    <div v-for="item in heroes" :key="item.id" class="hero-row">
                        <img class="avatar" :src="avatarUrl(item.img)" :alt="item.name" />
                        <div class="meta">
                            <div class="name">{{ item.name }}</div>
                        </div>
                        <div class="count" :class="{ muted: item.count === 0 }">
                            {{ item.count }} 次
                        </div>
                        <a-button
                            v-if="canManage"
                            size="small"
                            :loading="uploadingId === item.id"
                            @click="triggerUpload(item)"
                        >
                            上传
                        </a-button>
                        <a-button type="primary" size="small" @click="openHero(item)">阵容</a-button>
                    </div>
                </div>
                <div v-else class="empty-block">暂无魔盒数据，请确认后端已同步</div>
            </template>

            <template v-else>
                <section class="section">
                    <div class="detail-head">
                        <img class="avatar lg" :src="avatarUrl(current.img)" :alt="current.name" />
                        <div class="detail-meta">
                            <div class="name">{{ current.name }}</div>
                            <div class="key">通关阵容 · {{ current.count }} 次</div>
                        </div>
                        <div class="detail-actions">
                            <a-button
                                v-if="current.images.length && previewAll"
                                size="small"
                                @click="previewAll = false"
                            >
                                返回名称列表
                            </a-button>
                            <a-button
                                v-if="current.images.length && !previewAll"
                                size="small"
                                type="primary"
                                ghost
                                @click="previewAll = true"
                            >
                                预览全部图片
                            </a-button>
                            <a-button
                                v-if="canManage"
                                size="small"
                                :loading="uploadingId === current.id"
                                @click="triggerUpload(current)"
                            >
                                上传
                            </a-button>
                        </div>
                    </div>

                    <template v-if="!current.images.length">
                        <div class="empty">
                            {{ canManage ? "该英雄暂无通关图，可点击上传" : "该英雄暂无通关图" }}
                        </div>
                    </template>

                    <!-- 默认：名称列表，点击直接打开图片 -->
                    <template v-else-if="!previewAll">
                        <div class="name-list">
                            <div v-for="(img, index) in current.images" :key="img.id || img.url" class="name-row">
                                <button type="button" class="name-main" @click="openImage(img.url)">
                                    <span class="name-index">{{ index + 1 }}</span>
                                    <span class="name-text">{{ displayImageName(img, index) }}</span>
                                </button>
                                <a-button
                                    v-if="canManage"
                                    size="small"
                                    danger
                                    :loading="deletingId === img.id"
                                    @click="removeImage(img)"
                                >
                                    删除
                                </a-button>
                            </div>
                        </div>
                        <div class="hint">点击名称直接打开图片，或点上方「预览全部图片」</div>
                    </template>

                    <!-- 预览全部图片 -->
                    <template v-else>
                        <div class="img-list">
                            <div v-for="(img, index) in current.images" :key="img.id || img.url" class="img-card">
                                <div class="img-head">
                                    <div class="img-title">{{ displayImageName(img, index) }}</div>
                                    <a-button
                                        v-if="canManage"
                                        size="small"
                                        danger
                                        :loading="deletingId === img.id"
                                        @click="removeImage(img)"
                                    >
                                        删除
                                    </a-button>
                                </div>
                                <button type="button" class="img-btn" @click="openImage(img.url)">
                                    <img
                                        :src="img.url"
                                        :alt="img.name || `${current.name} ${index + 1}`"
                                        loading="lazy"
                                    />
                                </button>
                            </div>
                        </div>
                        <div class="hint">点击图片可查看大图</div>
                    </template>
                </section>
            </template>
        </a-spin>

        <template v-if="canManage">
            <input
                ref="fileInputRef"
                class="file-input"
                type="file"
                accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
                @change="onFileChange"
            />

            <a-modal
                v-model:open="nameModalOpen"
                title="给通关图起名"
                ok-text="上传"
                cancel-text="取消"
                :confirm-loading="uploadingId != null"
                destroy-on-close
                @ok="confirmUpload"
                @cancel="cancelUpload"
            >
                <a-input
                    v-model:value="uploadName"
                    placeholder="例如：一类快攻 / 二类控制"
                    maxlength="64"
                    allow-clear
                    @pressEnter="confirmUpload"
                />
            </a-modal>
        </template>
    </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref, watch } from "vue";
import { Modal, message } from "ant-design-vue";
import { useRoute } from "vue-router";
import router from "@/router";
import { isAdmin } from "@/utils/admin";
import { deleteMoheImage, getMoheList, uploadMoheImage } from "@/api/mohe";

type MoheImageItem = {
    id: number;
    seq: number;
    name: string;
    url: string;
};

type MoheItem = {
    id: number;
    heroId: number;
    name: string;
    img: string;
    heroKey: string;
    count: number;
    images: MoheImageItem[];
};

const API_BASE = import.meta.env.VITE_APP_BASE_URL;
const IMG_PREFIX = API_BASE + "heroImg";

const route = useRoute();
const listPath = computed(() => (String(route.path).startsWith("/moheAdmin") ? "/moheAdmin" : "/mohe"));
const canManage = computed(
    () => Boolean(route.meta.moheManage) && isAdmin() && listPath.value === "/moheAdmin"
);
const routeHeroKey = computed(() => String(route.params.heroKey || "").trim());

const loading = ref(true);
const uploadingId = ref<number | null>(null);
const deletingId = ref<number | null>(null);
const heroes = ref<MoheItem[]>([]);
const current = ref<MoheItem | null>(null);
const previewAll = ref(false);
const fileInputRef = ref<HTMLInputElement | null>(null);
const pendingUpload = ref<MoheItem | null>(null);
const pendingFile = ref<File | null>(null);
const nameModalOpen = ref(false);
const uploadName = ref("");

function avatarUrl(img: string) {
    return IMG_PREFIX + img;
}

function displayImageName(img: MoheImageItem, index: number) {
    const base = img.name || `阵容${index + 1}`;
    return index === 0 ? `${base}（首通）` : base;
}

function absImageUrl(url: string) {
    if (!url) return "";
    if (/^https?:\/\//i.test(url)) return url;
    return API_BASE.replace(/\/?$/, "/") + String(url).replace(/^\//, "");
}

function normalizeItem(raw: any): MoheItem {
    const images: MoheImageItem[] = Array.isArray(raw?.images)
        ? raw.images.map((item: any, index: number) => {
              if (typeof item === "string") {
                  return {
                      id: index + 1,
                      seq: index + 1,
                      name: `阵容${index + 1}`,
                      url: absImageUrl(item)
                  };
              }
              return {
                  id: Number(item?.id) || index + 1,
                  seq: Number(item?.seq) || index + 1,
                  name: String(item?.name || `阵容${index + 1}`),
                  url: absImageUrl(item?.url || "")
              };
          })
        : [];
    return {
        id: Number(raw?.id) || 0,
        heroId: Number(raw?.heroId) || 0,
        name: String(raw?.name || ""),
        img: String(raw?.img || ""),
        heroKey: String(raw?.heroKey || ""),
        count: Number(raw?.count) || images.length,
        images
    };
}

function patchHero(item: MoheItem) {
    const idx = heroes.value.findIndex((h) => h.id === item.id);
    if (idx >= 0) {
        heroes.value[idx] = item;
        heroes.value = [...heroes.value].sort(
            (a, b) => b.count - a.count || a.id - b.id
        );
    }
    syncCurrentFromRoute();
}

function syncCurrentFromRoute() {
    const key = routeHeroKey.value;
    if (!key) {
        current.value = null;
        previewAll.value = false;
        return;
    }
    const hit = heroes.value.find((h) => h.heroKey === key);
    if (!hit) {
        current.value = null;
        return;
    }
    if (current.value?.id !== hit.id) {
        previewAll.value = false;
    }
    current.value = hit;
}

async function loadList() {
    loading.value = true;
    try {
        const res: any = await getMoheList();
        if (res?.data?.code !== 200) {
            message.error(res?.data?.msg || "加载失败");
            return;
        }
        heroes.value = (res.data.data || []).map(normalizeItem);
        syncCurrentFromRoute();
        if (routeHeroKey.value && !current.value) {
            message.warning("未找到该英雄通关数据");
            router.replace(listPath.value);
        }
    } catch {
        message.error("加载魔盒通关失败");
    } finally {
        loading.value = false;
    }
}

function openHero(item: MoheItem) {
    previewAll.value = false;
    router.push(`${listPath.value}/${item.heroKey}`);
}

function backToList() {
    previewAll.value = false;
    router.push(listPath.value);
}

function openImage(src: string) {
    window.open(src, "_blank", "noopener,noreferrer");
}

function goBack() {
    if (routeHeroKey.value) {
        backToList();
        return;
    }
    router.go(-1);
}

function triggerUpload(item: MoheItem) {
    if (!canManage.value) {
        message.warning("请从管理员菜单进入后再上传");
        return;
    }
    pendingUpload.value = item;
    const input = fileInputRef.value;
    if (!input) return;
    input.value = "";
    input.click();
}

function removeImage(img: MoheImageItem) {
    if (!canManage.value) {
        message.warning("请从管理员菜单进入后再删除");
        return;
    }
    Modal.confirm({
        title: "删除通关图",
        content: `确认删除「${img.name || "该阵容图"}」？`,
        okText: "删除",
        okType: "danger",
        cancelText: "取消",
        async onOk() {
            deletingId.value = img.id;
            try {
                const res: any = await deleteMoheImage(img.id);
                if (res?.data?.code !== 200) {
                    message.error(res?.data?.msg || "删除失败");
                    return;
                }
                const updated = normalizeItem(res.data.data);
                patchHero(updated);
                if (!updated.images.length) {
                    previewAll.value = false;
                }
                message.success("删除成功");
            } catch {
                // request interceptor already toasts
            } finally {
                deletingId.value = null;
            }
        }
    });
}

function onFileChange(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !pendingUpload.value) {
        pendingUpload.value = null;
        return;
    }
    pendingFile.value = file;
    uploadName.value = file.name.replace(/\.[^.]+$/, "") || `阵容${(pendingUpload.value.count || 0) + 1}`;
    nameModalOpen.value = true;
}

function cancelUpload() {
    nameModalOpen.value = false;
    pendingUpload.value = null;
    pendingFile.value = null;
    uploadName.value = "";
}

async function confirmUpload() {
    if (!canManage.value) {
        message.warning("请从管理员菜单进入后再上传");
        cancelUpload();
        return;
    }
    const target = pendingUpload.value;
    const file = pendingFile.value;
    const name = uploadName.value.trim();
    if (!target || !file) {
        cancelUpload();
        return;
    }
    if (!name) {
        message.warning("请填写图片名称");
        return;
    }

    uploadingId.value = target.id;
    try {
        const res: any = await uploadMoheImage({
            file,
            name,
            moheId: target.id,
            heroKey: target.heroKey
        });
        if (res?.data?.code !== 200) {
            message.error(res?.data?.msg || "上传失败");
            return;
        }
        const updated = normalizeItem(res.data.data);
        patchHero(updated);
        message.success("上传成功");
        cancelUpload();
    } catch {
        // request interceptor already toasts
    } finally {
        uploadingId.value = null;
    }
}

watch(routeHeroKey, () => {
    syncCurrentFromRoute();
});

onMounted(() => {
    loadList();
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
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    padding: 12px;
    margin-bottom: 12px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.toolbar-text {
    min-width: 0;
}

.title {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
    color: #1f2937;
}

.subtitle {
    margin: 4px 0 0;
    font-size: 12px;
    color: #94a3b8;
}

.actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    flex-shrink: 0;
}

.hero-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.hero-row {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    background: #fff;
    box-sizing: border-box;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.avatar {
    width: 44px;
    height: 44px;
    border-radius: 8px;
    object-fit: cover;
    border: 1px solid #eef1f5;
    flex-shrink: 0;

    &.lg {
        width: 56px;
        height: 56px;
    }
}

.meta {
    min-width: 0;
    flex: 1;
}

.detail-meta {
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

.key {
    margin-top: 2px;
    font-size: 12px;
    color: #94a3b8;
}

.count {
    flex-shrink: 0;
    min-width: 48px;
    text-align: right;
    font-size: 13px;
    font-weight: 650;
    color: #2563eb;

    &.muted {
        color: #94a3b8;
        font-weight: 500;
    }
}

.section {
    margin-bottom: 14px;
    padding: 12px;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
    box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}

.detail-head {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
    flex-wrap: wrap;
}

.detail-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-left: auto;
}

.name-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.name-row {
    display: flex;
    align-items: center;
    gap: 8px;
}

.name-main {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border: 1px solid #e8ebf0;
    border-radius: 8px;
    background: #f8fafc;
    text-align: left;
    cursor: pointer;
    transition: background 0.15s ease;

    &:active {
        background: #eef2f7;
    }
}

.name-index {
    flex-shrink: 0;
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: #e2e8f0;
    color: #475569;
    font-size: 12px;
    font-weight: 650;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.name-text {
    min-width: 0;
    font-size: 0.92rem;
    font-weight: 600;
    color: #1f2937;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.img-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.img-card {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.img-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
}

.img-title {
    font-size: 0.9rem;
    font-weight: 650;
    color: #1f2937;
    min-width: 0;
}

.img-btn {
    display: block;
    width: 100%;
    padding: 0;
    border: none;
    background: transparent;
    cursor: zoom-in;
}

.img-btn img {
    display: block;
    width: 100%;
    max-width: 100%;
    border-radius: 8px;
    border: 1px solid #eef1f5;
}

.hint {
    margin-top: 8px;
    font-size: 12px;
    color: #9ca3af;
}

.empty,
.empty-block {
    font-size: 13px;
    color: #94a3b8;
}

.empty-block {
    padding: 24px 12px;
    text-align: center;
    background: #fff;
    border: 1px solid #e8ebf0;
    border-radius: 10px;
}

.file-input {
    display: none;
}

@media (min-width: 768px) {
    .page {
        padding: 16px 20px;
        max-width: 960px;
        margin: 0 auto;
    }

    .title {
        font-size: 1.1rem;
    }

    .img-btn img {
        width: 56%;
        max-width: 560px;
    }
}
</style>
