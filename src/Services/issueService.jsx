import api from "../Services/api";

export const getIssuesByOwnerId = async (ownerId) => {
  const res = await api.get(`/issues/owner/${ownerId}`);
  return res.data;
};
