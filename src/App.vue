<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import Navbar from "./components/Navbar.vue";
import PageContainer from "./components/PageContainer.vue";
import { useLocalStorage } from "@vueuse/core";
import { unsafeWindow } from "$";

const loading = ref(true);
const galleryInfo = ref<HitomiGalleryInfo>();
const pageNumber = ref(1);
const scale = useLocalStorage('viewer-scale', .7);
const sizePolicy = useLocalStorage<SizePolicy>('viewer-size-policy', 'viewport-width');

onMounted(() => {
    const interval = setInterval(() => {
        if (unsafeWindow.galleryinfo) {
            clearInterval(interval);
            galleryInfo.value = unsafeWindow.galleryinfo;
            loading.value = false;
        }
    }, 100);

    const hashPage = (location.hash || '').replace('#', '');
    if (hashPage) {
        const pageNum = parseInt(hashPage);
        if (!isNaN(pageNum)) {
            pageNumber.value = pageNum - 1;
        }
    }
});

watch(pageNumber, () => {
    location.replace(`#${pageNumber.value + 1}`);
});
</script>

<template>
    <template v-if="loading">LOADING</template>
    <div class="h-screen w-screen overflow-hidden flex flex-col" v-else-if="galleryInfo">
        <navbar
            :gallery-info
            v-model:size-policy="sizePolicy"
            v-model:scale="scale"
            v-model:page-number="pageNumber"
        />
        <page-container
            v-model:page-number="pageNumber"
            :gallery-info
            :size-policy
            :scale
        />
    </div>
</template>

<style scoped>
</style>
