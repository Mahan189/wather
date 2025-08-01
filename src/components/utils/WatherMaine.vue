<template>
  <div>
    <h1>Weather App</h1>
    <input @keyup.enter="fetchWeather" v-model="city" placeholder="Enter city" />
    <button @click="fetchWeather">Get Weather</button>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>
    <div v-if="weather">
      <h2>{{ weather.name }}</h2>
      <p>Temperature: {{ weather.main.temp }} °C</p>
      <p>Weather: {{ weather.weather[0].description }}</p>
      <p class="man">wind-deg: {{ weather.wind.speed }}_{{ weather.wind.deg }}</p>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue';
import { fetchWeatherData } from '@/components/utils/WeatherApi'; // اطمینان از مسیر صحیح

export default defineComponent({
  name: 'WatherMaine',
  setup() {
    const city = ref('');
    const weather = ref<any>(null);
    const loading = ref(false);
    const error = ref('');

    async function fetchWeather() {
      if (!city.value) {
        error.value = 'Please enter a city';
        return;
      }
      error.value = '';
      loading.value = true;

      const data = await fetchWeatherData(city.value);
      if (data) {
        weather.value = data;
         console.log( data)
      } else {
        error.value = 'City not found';
        weather.value = null;
      }
      loading.value = false;
    }

    return {
      city,
      weather,
      loading,
      error,
      fetchWeather,
    };
  },
});
</script>

<style scoped>
/* استایل‌های کامپوننت */
input {
  margin-right: 10px;
}
</style>