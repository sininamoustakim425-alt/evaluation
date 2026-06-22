import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import FormationsView from '../views/FormationsView.vue';
import FormationDetailView from '../views/FormationDetailView.vue';
import FavorisView from '../views/FavorisView.vue';
import ContactView from '../views/ContactView.vue';
import InscriptionView from '../views/InscriptionView.vue';
import IdentificationView from '../views/IdentificationView.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/formations', component: FormationsView },
    { path: '/formations/:id', component: FormationDetailView },
    { path: '/favoris', component: FavorisView },
    { path: '/contact', component: ContactView },
    { path: '/inscription', component: InscriptionView },
    { path: '/identification', component: IdentificationView },
  ],
});

export default router;