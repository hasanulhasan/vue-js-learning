import HomeViews from "@/views/HomeViews.vue";
import JobsView from "@/views/JobsView.vue";
import {createRouter, createWebHashHistory, createWebHistory} from 'vue-router'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: HomeViews
        },
        {
            path: '/jobs',
            name: 'jobs',
            component: JobsView
        }
    ]
})

export default router