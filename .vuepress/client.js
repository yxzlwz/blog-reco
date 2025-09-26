import { onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import { defineClientConfig } from '@vuepress/client';
import { polyfillCountryFlagEmojis } from 'country-flag-emoji-polyfill';

const updateYiyan = () => {
  console.log('updateYiyan');
  if (window.location.pathname === '/') {
    fetch('https://api.yixiangzhilv.com/yiyan/sentence/get/')
      .then(res => res.json())
      .then(data => {
        if (data.provenance && data.author) {
          data.from_show = `${data.provenance} · ${data.author}`;
        } else {
          data.from_show = `${data.provenance || data.author}`;
        }
        const yiyan = `${data.content} - 「${data.from_show}」`;
        const element = document.getElementsByClassName('tagline')[0];
        element.innerHTML = yiyan;
      })
      .catch(err => {
        // fallback to hitokoto
        console.error(err);
        fetch('https://international.v1.hitokoto.cn/')
          .then(res => res.json())
          .then(data => {
            if (data.provenance && data.author) {
              data.from_show = `${data.from} · ${data.from_who}`;
            } else {
              data.from_show = `${data.from || data.from_who}`;
            }
            const yiyan = `${data.hitokoto} - 「${data.from_show}」`;
            const element = document.getElementsByClassName('tagline')[0];
            element.innerHTML = yiyan;
          });
      });
  }
};

export default defineClientConfig({
  setup() {
    onMounted(() => {
      polyfillCountryFlagEmojis();

      updateYiyan();
      const route = useRoute();
      watch(route, updateYiyan);
    });
  },
  rootComponents: [],
});
