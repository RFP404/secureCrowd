import apiClient from './api';

export const authService = {
  register: async (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    ticketNumber: string;
    sectionCode: string;
  }) => {
    const response = await apiClient.post('/auth/register', userData);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me');
    return response.data.user;
  },
};

export const messageService = {
  sendMessage: async (content: string, sectionId: string) => {
    const response = await apiClient.post('/messages', {
      content,
      sectionId,
    });
    return response.data;
  },

  getMessages: async (sectionId: string, limit = 50, offset = 0) => {
    const response = await apiClient.get('/messages', {
      params: { sectionId, limit, offset },
    });
    return response.data;
  },

  getSectionMessages: async (sectionId: string) => {
    const response = await apiClient.get(`/messages/section/${sectionId}`);
    return response.data.messages;
  },
};

export const alertService = {
  createAlert: async (alertData: {
    type: string;
    description: string;
    severity: string;
    sectionId: string;
  }) => {
    const response = await apiClient.post('/alerts', alertData);
    return response.data;
  },

  getAlerts: async (status?: string, sectionId?: string) => {
    const response = await apiClient.get('/alerts', {
      params: { status, sectionId },
    });
    return response.data.alerts;
  },

  getAlertById: async (alertId: string) => {
    const response = await apiClient.get(`/alerts/${alertId}`);
    return response.data.alert;
  },

  updateAlertStatus: async (
    alertId: string,
    status: string,
    resolution?: string
  ) => {
    const response = await apiClient.patch(`/alerts/${alertId}`, {
      status,
      resolution,
    });
    return response.data;
  },
};

export const sectionService = {
  getAllSections: async () => {
    const response = await apiClient.get('/sections');
    return response.data.sections;
  },

  getSectionById: async (sectionId: string) => {
    const response = await apiClient.get(`/sections/${sectionId}`);
    return response.data;
  },

  createSection: async (sectionData: {
    sectionCode: string;
    description: string;
    capacity: number;
    level: string;
  }) => {
    const response = await apiClient.post('/sections', sectionData);
    return response.data;
  },

  updateSectionStatus: async (sectionId: string, status: string) => {
    const response = await apiClient.patch(`/sections/${sectionId}`, {
      status,
    });
    return response.data;
  },
};
