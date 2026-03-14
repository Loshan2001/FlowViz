import axios from 'axios'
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

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const loginWithGithub = (): void => {
  window.location.href = '/api/auth/github'
}

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout')
  localStorage.removeItem('FlowViz_token')
}

export default api
