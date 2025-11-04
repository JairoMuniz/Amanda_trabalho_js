import axios from 'axios'

const API_BASE = 'http://localhost:4000'

const api = axios.create({ baseURL: API_BASE })

let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
  failedQueue.forEach(prom => {
    if (error) prom.reject(error)
    else prom.resolve(token)
  })
  failedQueue = []
}

api.interceptors.request.use(config => {
  try {
    const company = JSON.parse(localStorage.getItem('company') || 'null')
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    const session = company || user
    if (session && session.token) {
      config.headers['Authorization'] = `Bearer ${session.token}`
    }
  } catch (e) {
    // ignore
  }
  return config
})

api.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const company = JSON.parse(localStorage.getItem('company') || 'null')
        const user = JSON.parse(localStorage.getItem('user') || 'null')
        const session = company || user
        const refresh = session?.refresh
        if (!refresh) return Promise.reject(error)

        if (isRefreshing) {
          return new Promise(function (resolve, reject) {
            failedQueue.push({ resolve, reject })
          }).then(token => {
            originalRequest.headers['Authorization'] = 'Bearer ' + token
            return api(originalRequest)
          }).catch(err => Promise.reject(err))
        }

        isRefreshing = true
        const resp = await axios.post(`${API_BASE}/refresh-token`, { refresh })
        const newToken = resp.data.token
        const newRefresh = resp.data.refresh

        // update storage
        if (company) {
          company.token = newToken
          if (newRefresh) company.refresh = newRefresh
          localStorage.setItem('company', JSON.stringify(company))
        } else if (user) {
          user.token = newToken
          if (newRefresh) user.refresh = newRefresh
          localStorage.setItem('user', JSON.stringify(user))
        }

        processQueue(null, newToken)
        originalRequest.headers['Authorization'] = 'Bearer ' + newToken
        return api(originalRequest)
      } catch (err) {
        processQueue(err, null)
        // failed refresh -> clear storage and redirect to login
        localStorage.removeItem('company')
        localStorage.removeItem('user')
        try { window.location.href = '/login-user' } catch (e) {}
        return Promise.reject(err)
      } finally {
        isRefreshing = false
      }
    }
    return Promise.reject(error)
  }
)

export default api
