import { createRouter, createWebHistory } from 'vue-router';
import LandingPage from '@/views/Landing.vue';
import HomePage from '@/views/Home.vue';  // Ensure you import HomePage
import PlantsDirectory from '@/views/PlantsDirectory';
import VirtualTour from '@/views/VirtualTour'
import BuildYourGarden from '@/views/BuildYourGarden'
import AIRecommendations from '@/views/AIRecommendations'
import ContactUs from '@/views/ContactUs'
import BlogPage from '@/views/Blog'
import ShopPage from '@/views/Shop'
import LoginPage from '@/views/Login.vue'
import AboutUs from '@/views/AboutUs.vue';
// import Dashboard from '@/views/Dashboard.vue';
import PlantsPage from '@/views/Plants.vue'; // Import your Plants page component
import SeedsPage from '@/views/Seeds.vue'; // Import your Seeds page component
import PlantersPage from '@/views/Planters.vue'; // Import your Planters page component
import ToolsPage from '@/views/Tools.vue'; // Import your Tools page component


const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),  // Using createWebHistory
  routes: [
    {
        path: '/',
        name: 'LandingPage',
        component: LandingPage
    },
    {
        path: '/home',  // Path for the HomePage
        name: 'HomePage',
        component: HomePage
    },
    {
        path: '/plants-directory',
        name: 'PlantsDirectory',
        component: PlantsDirectory
    },
    {
        path: '/virtual-tour',
        name: 'VirtualTour',
        component: VirtualTour
    },
    {
        path: '/build-your-garden',
        name: 'BuildYourGarden',
        component: BuildYourGarden
    },
    {
        path: '/ai-recommendations',
        name: 'AIRecommendations',
        component: AIRecommendations
    },
    {
        path: '/contact-us',
        name: 'ContactUs',
        component: ContactUs
    },
    {
        path: '/blog',
        name: 'BlogPage',
        component: BlogPage
    },
    {
        path: '/shop',
        name: 'ShopPage',
        component: ShopPage
    },
    {
        path: '/login',
        name: 'LoginPage',
        component: LoginPage
    },
    {
        path: '/about-us',
        name: 'AboutUs',
        component: AboutUs
    },
    {
      path: '/shop/plants',
      name: 'PlantsPage',
      component: PlantsPage
    },
    {
      path: '/shop/seeds',
      name: 'SeedsPage',
      component: SeedsPage
    },
    {
      path: '/shop/planters',
      name: 'PlantersPage',
      component: PlantersPage
    },
    {
      path: '/shop/tools',
      name: 'ToolsPage',
      component: ToolsPage
    },
    
  ]
});

router.beforeEach((to, from, next) => {
    if (to.matched.some(record => record.meta.requiresAuth)) {
      const token = localStorage.getItem('token');
      if (!token) {
        next('/login'); // Redirect to login if no token
      } else {
        next();
      }
    } else {
      next();
    }
  });

export default router;