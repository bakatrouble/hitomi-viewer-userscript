import { createApp } from 'vue';
import './style.css';
import App from './App.vue';


createApp(App).mount(
    (() => {
        document.querySelectorAll([
            '.navbar',
            '.mobile-navbar',
            '#mobileImages',
            '#preload',
            '#postload',
            '#popmagicldr',
            '#comicImages',
            'link[rel=stylesheet]',
        ].join(',')).forEach(el => {
            if (el.tagName === 'LINK') {
                el.remove();
            } else {
                (el as HTMLElement).style.display = 'none';
            }
        });
        const app = document.createElement('div');
        document.body.append(app);
        return app;
    })(),
);
