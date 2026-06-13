import { createApp } from 'vue';
import './style.css';
import App from './App.vue';


createApp(App).mount(
    (() => {
        console.log('galleryinfo', window.galleryinfo);
        // (document.querySelector('.navbar')! as HTMLDivElement).style.display = 'none';
        // (document.querySelector('#comicImages')! as HTMLDivElement).style.display = 'none';
        document.querySelectorAll([
            '.navbar',
            '.mobile-navbar',
            '#mobileImages',
            '#preload',
            '#postload',
            '#popmagicldr',
            '#comicImages',
            'link[rel=stylesheet]',
        ].join(',')).forEach(el => el.remove());
        const app = document.createElement('div');
        document.body.append(app);
        return app;
    })(),
);
