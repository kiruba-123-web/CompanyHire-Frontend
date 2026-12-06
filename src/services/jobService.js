
import api from "./api";

const getOpenJobs = async () => {
  const response = await api.get("/job/open");
  return response.data;
};

const searchJobs = async (title) => {
  const response = await api.get("/job/search", {
    params: { title },
  });

  return response.data;
};

const getJobById = async (jobId) => {
  const response = await api.get(`/job/${jobId}`);
  return response.data;
};

const jobService = {
  getOpenJobs,
  searchJobs,
  getJobById,
};

export default jobService;
