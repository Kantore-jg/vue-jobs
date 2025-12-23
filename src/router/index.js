import { createRouter,createWebHistory } from 'vue-router'
import HomView from '@/views/HomView.vue'
import JobListings from '@/components/JobListings.vue';
import NotFoundView from '@/components/NotFoundView.vue';
import JobView from '@/views/JobView.vue';
import AddJobView from '@/views/AddJobView.vue';
import EditJobView from '@/views/EditJobView.vue';

const router = createRouter({
    history:createWebHistory(import.meta.env.BASE_URL),
    routes:[
        {
            path:'/',
            name:'home',
            component: HomView
        },
        {
            path:'/jobs',
            name:'Jobs',
            component: JobListings
        },
        {
            path:'/jobs/:id',
            name:'job',
            component:JobView,
        },
        {
            path:'/:catchAll(.*)',
            name:'not-found',
            component: NotFoundView
        },
        {
            path:'/job/add',
            name:'add-job',
            component:AddJobView
        },
        {
            path:'/jobs/edit/:id',
            name:'edit-job',
            component:EditJobView
        }
    ]
})

export default router;