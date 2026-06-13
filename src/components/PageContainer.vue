<script setup lang="ts">
import { computed, useTemplateRef, watch } from "vue";
import { useElementBounding } from "@vueuse/core";
import { unsafeWindow } from "$";

const { galleryInfo, sizePolicy, scale } = defineProps<{
    galleryInfo: HitomiGalleryInfo;
    sizePolicy: SizePolicy;
    scale: number;
}>();
const pageNumber = defineModel<number>('pageNumber');
const file = computed(() => galleryInfo.files[pageNumber.value || 0]);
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

const srcFromPage = (page: HitomiMedia) => unsafeWindow.url_from_url_from_hash(galleryInfo.id, page, page.hasavif ? 'avif' : 'webp');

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

watch(pageNumber, () => container.value?.scroll({ top: 0, behavior: 'instant' }));
</script>

<template>
<div class="page-container" ref="container">
    <div class="relative m-auto">
        <a
            v-if="pageNumber! > 0"
            class="absolute w-1/3 top-0 bottom-0 left-0"
            :href="`#${pageNumber!-1}`"
            @click.prevent="pageNumber!--"
        />
        <a
            v-if="pageNumber! < galleryInfo.files.length - 1"
            class="absolute w-2/3 top-0 bottom-0 right-0"
            :href="`#${pageNumber!+1}`"
            @click.prevent="pageNumber!++"
        />
        <img alt="Page" :src="pageSrc" v-bind="imageSize" />
    </div>
</div>
<img alt="preload" v-for="prefetch in prefetchImages" rel="preload" :src="prefetch" class="hidden" />
</template>

<style scoped>
@reference "../style.css";

.page-container {
    @apply grow overflow-y-auto flex flex-col items-center py-2;
}
</style>