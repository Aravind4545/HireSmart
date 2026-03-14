import axiosInstance from './axiosInstance';

export const getAllJobs = () =>
    axiosInstance.get('/api/jobs');

export const postJob = (userId, jobData) =>
    axiosInstance.post(`/api/jobs?userId=${userId}`, jobData);
