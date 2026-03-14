import axiosInstance from './axiosInstance';

export const applyToJob = (jobId, userId) =>
    axiosInstance.post(`/api/jobs/${jobId}/apply?userId=${userId}`);

export const getApplicants = (jobId) =>
    axiosInstance.get(`/api/jobs/${jobId}/applications`);
