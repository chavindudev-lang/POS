
import api from './api';

const serviceJobService = {
  // Get all service types/offerings
  getServiceTypes: async () => {
    const response = await api.get('/services');
    return response.data;
  },

  // Get all service jobs
  getServiceJobs: async (params = {}) => {
    const response = await api.get('/service-jobs', { params });
    return response.data;
  },

  // Get single service job
  getServiceJobById: async (id) => {
    const response = await api.get(`/service-jobs/${id}`);
    return response.data;
  },

  // Create service job
  createServiceJob: async (jobData) => {
    const response = await api.post('/service-jobs', jobData);
    return response.data;
  },

  // Update service job
  updateServiceJob: async (id, jobData) => {
    const response = await api.put(`/service-jobs/${id}`, jobData);
    return response.data;
  },

  // Update job status
  updateJobStatus: async (id, statusData) => {
    const response = await api.put(`/service-jobs/${id}/status`, statusData);
    return response.data;
  },

  // Delete service job
  deleteServiceJob: async (id) => {
    const response = await api.delete(`/service-jobs/${id}`);
    return response.data;
  },

  // Get active jobs
  getActiveJobs: async () => {
    const response = await api.get('/service-jobs', {
      params: { status: 'in-progress,pending' }
    });
    return response.data;
  },

  // Assign technician
  assignTechnician: async (jobId, employeeId) => {
    const response = await api.put(`/service-jobs/${jobId}/assign`, {
      employeeId
    });
    return response.data;
  },

  // Add job notes
  addJobNote: async (jobId, note) => {
    const response = await api.post(`/service-jobs/${jobId}/notes`, { note });
    return response.data;
  },

  // Get job timeline
  getJobTimeline: async (jobId) => {
    const response = await api.get(`/service-jobs/${jobId}/timeline`);
    return response.data;
  },
};

export default serviceJobService;

