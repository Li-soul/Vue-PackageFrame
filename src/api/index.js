import Axios from 'axios'

const api = Axios.create({
    url:'/api',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
})

export default api