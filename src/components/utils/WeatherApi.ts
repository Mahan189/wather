import axios from 'axios';

const API_KEY = "6c094ee783de901d5e926c45ed0c2a9d";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeatherData(city: string) {
     try {
        const response = await axios.get(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric`);
        return response.data;
       console.log(response.data)
    } catch (error) {
        console.error('Error fetching weather data:', error);
        return null; // در صورت بروز خطا، null برمی‌گرداند
    }
}