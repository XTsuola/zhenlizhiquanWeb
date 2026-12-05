<template>
    <a-segmented v-model:value="tab" :options="options" block class="tabs" />
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { isAdmin } from "@/utils/admin";

const tab = defineModel<string>({ required: true });

const options = computed(() => {
    const list = [{ label: "英雄统计", value: "stats" }];
    if (isAdmin()) {
        list.push({ label: "英雄评测", value: "review" });
    }
    return list;
});
</script>

<style lang="less" scoped>
.tabs {
    width: 100%;
    margin-bottom: 10px;
}
</style>
