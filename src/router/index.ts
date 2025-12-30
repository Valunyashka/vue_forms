import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import FormLogin from '@/views/FormLogin.vue';
import FormProfile from '@/views/FormProfile.vue';
import FormProduct from '@/views/FormProduct.vue';
import FormSurvey from '@/views/FormSurvey.vue';
import HistoryView from '@/views/HistoryView.vue';

const routes: Array<RouteRecordRaw> = [
  { path: '/', component: FormLogin },
  { path: '/profile', component: FormProfile },
  { path: '/product', component: FormProduct },
  { path: '/survey', component: FormSurvey },
  { path: '/history', component: HistoryView },
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
