import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/Home.vue')
  },
  {
    path: '/clock',
    name: 'clock',
    component: () => import('../pages/Clock.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;