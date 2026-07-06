import axios from "axios";

const API_URL = "https://restcountries.com/v3.1";

export const getAllCountries = () =>
  axios.get(`${API_URL}/all`);

export const getCountryByName = (name) =>
  axios.get(`${API_URL}/name/${name}`);