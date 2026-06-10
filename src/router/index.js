import { route } from 'quasar/wrappers'
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        component: () => import('pages/IndexPage.vue')
      }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default route(function () {
  const Router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior (to) {
      if (to.hash) {
        return {
          el: to.hash,
          behavior: 'smooth',
          top: 100
        }
      }
      return { top: 0 }
    }
  })

  return Router
})