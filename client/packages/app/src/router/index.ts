import {
  createRouter,
  createWebHashHistory,
  type RouteLocationNormalized,
  type NavigationGuardNext,
} from 'vue-router'
import { isLoggedIn } from '@/service/login'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/:conversationId?',
      name: 'Home',
      component: () => import('@/pages/Home.vue'),
    },
    {
      path: '/market',
      name: 'Market',
      component: () => import('@/pages/Market.vue'),
    },
    {
      path: '/stock',
      name: 'Stock',
      component: () => import('@/pages/Stock.vue'),
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/Login.vue'),
    },
    {
      path: '/share/:shareId?',
      name: 'share',
      meta:{
        unauthorized: true
      },
      component: () => import('@/pages/Share.vue'),
    },
  ],
})

router.beforeEach(
  (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
    console.log('router',to)
    if(to.meta.unauthorized){
      next()
    }else{
      if (to.name !== 'login' && !isLoggedIn()) {
        next({ name: 'login' })
      } else if (to.name === 'login' && isLoggedIn()) {
        next({ name: 'Home' })
      } else {
        next()
      }
    }
  },
)

export default router
