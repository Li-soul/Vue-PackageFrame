import {createRouter,createWebHistory} from 'vue-router'

import Home from '../components/Home.vue'
import Type from '../components/Type.vue'
import FavoList from '../components/FavoList.vue'
import User from '../components/User.vue'
import Login from '../router/Login.vue'

const routes = [
    //重定向
    {path:'/',redirect:'/main',},
    //主页面
    {path:"/main",component:Home,name:'Home',
        children:[
            //todo
        ]
    },
    //分类详情
    {path:"/Type",component:Type,name:'Type',
        children:[
            //todo
        ]},
    //购物车
    {path:"/FavoriteList",component:FavoList,name:'FavoriteList',meta:{requireAuth:true},
        children:[
            //todo
        ]},
    //用户
    {path:"/User",component:User,name:'User',meta:{requireAuth:true},
        children:[
            //todo
        ]
    },    
    {path:'/Login',name:'Login',component:Login}
]

const Route = createRouter({
    history:createWebHistory(),
    routes
})

Route.beforeEach((to, from, next) => {
    //todo
})



export default Route