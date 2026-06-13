<script setup lang="ts">
const { galleryInfo } = defineProps<{
    galleryInfo: HitomiGalleryInfo;
}>();
const scale = defineModel<number>('scale');
const sizePolicy = defineModel<SizePolicy>('sizePolicy');
const pageNumber = defineModel<number>('pageNumber');
const sizePolicyOptions: SizePolicy[] = ['relative', 'viewport-width', 'viewport-height'];
</script>

<template>
<div class="navbar">
    <div class="navbar-content">
        <div class="flex justify-start">
            <a class="gallery-title" :href="galleryInfo.galleryurl">{{galleryInfo.japanese_title || galleryInfo.title}}</a>
        </div>
        <div class="flex justify-center items-center h-full">
            <a class="paginator"
               href="#1"
               :data-disabled="pageNumber == 0"
               @click.prevent="!(pageNumber == 0) && (pageNumber = 0)"
            >&lt;&lt;</a>
            <a class="paginator"
               :href="`#${pageNumber!}`"
               :data-disabled="pageNumber == 0"
               @click.prevent="!(pageNumber == 0) && pageNumber!--"
            >&lt;</a>
            <span class="text-white mx-1.5">
                {{ pageNumber! + 1 }} / {{ galleryInfo.files.length }}
            </span>
            <a class="paginator"
               :href="`#${pageNumber! + 2}`"
               :data-disabled="pageNumber == galleryInfo.files.length - 1"
               @click.prevent="!(pageNumber == galleryInfo.files.length - 1) && pageNumber!++"
            >&gt;</a>
            <a class="paginator"
               :href="`#${galleryInfo.files.length}`"
               :data-disabled="pageNumber == galleryInfo.files.length - 1"
               @click.prevent="!(pageNumber == galleryInfo.files.length - 1) && (pageNumber = galleryInfo.files.length - 1)"
            >&gt;&gt;</a>
        </div>
        <div class="flex justify-end items-center h-full">
            <button
                class="paginator"
                @click.prevent="sizePolicy = sizePolicyOptions[(sizePolicyOptions.indexOf(sizePolicy!) + 1) % sizePolicyOptions.length]"
            >{{sizePolicy}}</button>
            <button
                class="paginator"
                :disabled="scale! <= .11"
                @click.prevent="scale! -= .1"
            >-</button>
            <span class="text-white mx-1.5">
                {{ Math.round(scale! * 100) }}%
            </span>
            <button
                class="paginator"
                @click.prevent="scale! += .1"
            >+</button>
        </div>
    </div>
</div>
</template>

<style scoped>
@reference "../style.css";

.navbar {
    @apply flex flex-row bg-navbar-bg text-navbar-text shadow-2xl/30 justify-center;

    .navbar-content {
        @apply flex flex-row w-[80%] items-center;

        & > div {
            @apply w-1/3;
        }
    }
}

.gallery-title {
    @apply  block text-2xl text-white my-1;
}

.paginator {
    @apply hover:text-white hover:bg-button-active px-3 h-full flex items-center cursor-pointer;

    &[data-disabled=true], &:disabled {
        @apply opacity-50 pointer-events-none;
    }
}
</style>
