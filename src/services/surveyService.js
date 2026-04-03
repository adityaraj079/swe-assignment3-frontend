import API from "./api";

export const submitSurvey = async (formData) => {
  return await API.post("/surveys", formData);
};

export const getSurveys = async () => {
  return await API.get("/surveys");
};

export const deleteSurvey = async (id) => {
  return await API.delete(`/surveys/${id}`);
};