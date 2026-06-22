import { createApp } from 'vue';
import { createPinia } from 'pinia';
import router from './router';
import App from './App.vue';

import 'bootstrap/dist/css/bootstrap.min.css';
import './assets/styles/app.css';
import './assets/styles/navbar.css';
import './assets/styles/footer.css';
import './assets/styles/hero.css';
import './assets/styles/formation-card.css';
import './assets/styles/formations.css';
import './assets/styles/formation-detail.css';
import './assets/styles/contact.css';
import './assets/styles/inscription.css';
import './assets/styles/identification.css';
import './assets/styles/favoris.css';

createApp(App)
  .use(createPinia())
  .use(router)
  .mount('#app');