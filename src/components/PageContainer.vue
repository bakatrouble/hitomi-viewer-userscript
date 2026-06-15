<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from "vue";
import { useElementBounding } from "@vueuse/core";

import { w } from "../utils";

const { galleryInfo, sizePolicy, scale } = defineProps<{
    galleryInfo: HitomiGalleryInfo;
    sizePolicy: SizePolicy;
    scale: number;
}>();
const pageNumber = defineModel<number>('pageNumber');
const file = computed(() => galleryInfo.files[pageNumber.value || 0]);
const visible = ref(false);
const container = useTemplateRef('container');
const boundingBox = useElementBounding(container);
const imageSize = computed(() => {
    const aspectRatio = file.value.width / file.value.height;
    if (sizePolicy == 'relative') {
        return {
            width: Math.round(file.value.width * scale),
            height: Math.round(file.value.height * scale),
        };
    } else if (sizePolicy == 'viewport-width') {
        const newWidth = boundingBox.width.value * scale;
        return {
            width: Math.round(newWidth),
            height: Math.round(newWidth / aspectRatio),
        };
    } else if (sizePolicy == 'viewport-height') {
        const newHeight = boundingBox.height.value * scale;
        return {
            width: Math.round(newHeight),
            height: Math.round(newHeight / aspectRatio),
        };
    }
    return undefined;
});

const srcFromPage = (page: HitomiMedia) => w.url_from_url_from_hash(galleryInfo.id, page, page.hasavif ? 'avif' : 'webp');

const pageSrc = computed(() => {
    return srcFromPage(file.value);
});
const prefetchImages = computed(() => {
    const result = [
        srcFromPage(galleryInfo.files[0]),
        srcFromPage(galleryInfo.files[galleryInfo.files.length - 1]),
    ];
    if (pageNumber.value! > 0) {
        result.push(srcFromPage(galleryInfo.files[pageNumber.value! - 1]));
    }
    if (pageNumber.value! < galleryInfo.files.length - 1) {
        result.push(srcFromPage(galleryInfo.files[pageNumber.value! + 1]));
    }
    return result;
});

watch(pageNumber, () => visible.value = false);

const onImageLoad = () => {
    container.value?.scroll({ top: 0, behavior: 'instant' });
    setTimeout(() => visible.value = true, 0);
}

const onNavigate = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    const rect = target.getBoundingClientRect();
    const clickPosition = (e.x - rect.x) / rect.width;
    if (clickPosition <= .3) {
        if (pageNumber.value! > 0) {
            pageNumber.value!--;
        }
    } else {
        if (pageNumber.value! < galleryInfo.files.length - 1) {
            pageNumber.value!++;
        } else {
            location.href = galleryInfo.galleryurl;
        }
    }
}
</script>

<template>
<div class="page-container" ref="container">
    <div class="relative m-auto">
        <a
            :href="pageNumber! < galleryInfo.files.length - 1 ? `#${pageNumber!+2}` : `#${pageNumber!+1}`"
            @click.prevent="onNavigate"
            title="Click to navigate"
        >
            <img
                alt="Page"
                :src="pageSrc"
                v-bind="imageSize"
                :key="pageNumber"
                :data-visible="visible"
                @load="onImageLoad"
            />
        </a>
    </div>
</div>
<img alt="preload" v-for="prefetch in prefetchImages" rel="preload" :src="prefetch" class="hidden" />
</template>

<style scoped>
@reference "../style.css";

.page-container {
    @apply grow overflow-y-auto flex flex-col items-center py-2;
}

img {
    @apply opacity-0 data-visible:opacity-100;
}
</style>