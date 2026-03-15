import axios from 'axios'
import toast from 'react-hot-toast'
import type { AnalysisJob, AnalysisResult, Project } from '@/types'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

// Auth token injection
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('FlowViz_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Error interceptor with toast notifications
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error)

    const status = error.response?.status
    const message = error.response?.data?.message || error.message

    if (status === 401) {
      toast.error('Session expired. Please log in again.')
      localStorage.removeItem('FlowViz_token')
      window.location.href = '/'
    } else if (status === 403) {
      toast.error('You don\u2019t have permission to perform this action.')
    } else if (status === 404) {
      toast.error('Resource not found.')
    } else if (status === 413) {
      toast.error('File too large. Maximum size is 500MB.')
    } else if (status && status >= 500) {
      toast.error('Server error. Please try again later.')
    } else if (!error.response) {
      toast.error('Network error. Check your connection.')
    } else {
      toast.error(message || 'Something went wrong.')
    }

    return Promise.reject(error)
  },
)

// ─── Analysis ─────────────────────────────────────────────────────────────────

export const uploadRepo = async (file: File): Promise<AnalysisJob> => {
  const form = new FormData()
  form.append('file', file)
  const { data } = await api.post<AnalysisJob>('/analysis/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const connectGithubRepo = async (repoUrl: string): Promise<AnalysisJob> => {
  const { data } = await api.post<AnalysisJob>('/analysis/github', { repoUrl })
  return data
}

export const getJobStatus = async (jobId: string): Promise<AnalysisJob> => {
  const { data } = await api.get<AnalysisJob>(`/analysis/jobs/${jobId}`)
  return data
}

export const getAnalysisResult = async (analysisId: string): Promise<AnalysisResult> => {
  const { data } = await api.get<AnalysisResult>(`/analysis/${analysisId}`)
  return data
}

export const rerunAnalysis = async (projectId: string): Promise<AnalysisJob> => {
  const { data } = await api.post<AnalysisJob>(`/analysis/rerun/${projectId}`)
  return data
}

// ─── Projects ─────────────────────────────────────────────────────────────────

export const getProjects = async (): Promise<Project[]> => {
  const { data } = await api.get<Project[]>('/projects')
  return data
}

export const getProject = async (id: string): Promise<Project> => {
  const { data } = await api.get<Project>(`/projects/${id}`)
  return data
}

export const deleteProject = async (id: string): Promise<void> => {
  await api.delete(`/projects/${id}`)
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const loginWithGithub = (): void => {
  window.location.href = '/api/auth/github'
}

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout')
  localStorage.removeItem('FlowViz_token')
}

export default api
