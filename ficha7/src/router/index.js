import { createRouter, createWebHistory } from 'vue-router'

import ContactosView from '@/views/ContactosView.vue'
import InicioView from '@/views/InicioView.vue'
import WorkshopsView from '@/views/WorkshopsView.vue'
import WorkshopView from '@/views/WorkshopView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:"/",name:"inico",component:InicioView},
    {path:"/workshops",name:"workshops",component:WorkshopsView},
    {path:"/contactos",name:"contactos",component:ContactosView},
    {path:"/workshops/:id",name:"workshop",component:WorkshopView}
  ],
})

export default router
