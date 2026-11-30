import axios from 'axios';
import {
  ContactPayload,
  ContactResponse,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function fetchExperience(): Promise<ExperienceItem[]> {
  const { data } = await apiClient.get<ExperienceItem[]>('/experience');
  return data;
}

export async function fetchProjects(): Promise<ProjectItem[]> {
  const { data } = await apiClient.get<ProjectItem[]>('/projects');
  return data;
}

export async function fetchSkills(): Promise<SkillCategory[]> {
  const { data } = await apiClient.get<SkillCategory[]>('/skills');
  return data;
}

export async function submitContactForm(
  payload: ContactPayload,
): Promise<ContactResponse> {
  const { data } = await apiClient.post<ContactResponse>('/contact', payload);
  return data;
}

export function getResumeDownloadUrl(): string {
  return `${API_BASE_URL}/resume`;
}
