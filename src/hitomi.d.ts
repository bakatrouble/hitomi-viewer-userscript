type HitomiMedia = {
    hash: string;
    height: number;
    width: number;
    name: string;
    hasavif?: number;
};

interface HitomiGalleryInfo {
    artists: any[];
    blocked: number;
    characters: any;
    date: string;
    datepublished: string;
    files: HitomiMedia[];
    galleryurl: string;
    groups: any;
    id: string;
    japanese_title: string;
    language: string;
    language_localname: string;
    language_url: string;
    languages: {
        name: string;
        language_localname: string;
        galleryid: number;
        url: string;
    }[];
    parodys: any;
    related: number[];
    scene_indexes: number[];
    tags: {
        female?: '1' | '';
        male?: '1' | '';
        tag: string;
        url: string;
    }[];
    title: string;
    type: string;
    video: any;
    videofilename: any;
}

interface Window {
    galleryinfo?: HitomiGalleryInfo;
    url_from_url_from_hash(galleryid: string, image: HitomiMedia, dir: string, ext?: string, base?: string): string;
}

type SizePolicy = 'relative' | 'viewport-width' | 'viewport-height';
