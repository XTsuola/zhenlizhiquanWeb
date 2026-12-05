<template>
    <HeroStats v-if="tab === 'stats'" v-model:tab="tab" />
    <HeroOverview v-else-if="tab === 'overview'" v-model:tab="tab" />
    <HeroReview v-else v-model:tab="tab" />
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { message } from "ant-design-vue";
import { isAdmin } from "@/utils/admin";
import HeroStats from "./heroStats.vue";
import HeroReview from "./heroReview.vue";
import HeroOverview from "./heroOverview.vue";

const route = useRoute();
const router = useRouter();

function parseTab(value: unknown) {
    if (value === "review" || value === "overview") return value;
    return "stats";
}

function ensureReviewAccess(value: unknown) {
    const next = parseTab(value);
    if (next === "review" && !isAdmin()) {
        message.warning("请先激活管理员");
        router.replace("/admin");
        return "stats";
    }
    return next;
}

const tab = ref(ensureReviewAccess(route.query.tab));

watch(tab, (value) => {
    const safe = ensureReviewAccess(value);
    if (safe !== value) {
        tab.value = safe;
        return;
    }
    const next = safe === "stats" ? undefined : safe;
    const current = parseTab(route.query.tab) === "stats" ? undefined : parseTab(route.query.tab);
    if (current === next) return;
    router.replace({ path: "/heroList", query: next ? { tab: next } : {} });
});

watch(
    () => route.query.tab,
    (value) => {
        tab.value = ensureReviewAccess(value);
    }
);
</script>
