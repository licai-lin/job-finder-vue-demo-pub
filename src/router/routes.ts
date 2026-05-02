import HomeView from '../views/HomeView.vue'
import JobDetailView from '../views/JobDetailView.vue'
import JobsView from '../views/JobsView.vue'
import OtherView from '../views/OtherView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/other',
    name: 'other',
    component: OtherView,
  },
  {
    path: '/jobs',
    name: 'jobs',
    component: JobsView,
  },
  {
    path: '/jobs/:id',
    name: 'job-detail',
    component: JobDetailView,
  },
]

export default routes
