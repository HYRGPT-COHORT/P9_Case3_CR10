import api from "../Services/api";

export const getProjectsByOwnerId = async (ownerId) => {
  const res = await api.get(`/projects/owner/${ownerId}`);
  return res.data;
};

export const deleteProject = async (projectId) => {
  const res = await api.delete(`/projects/${projectId}`);
  return res.data;
};
