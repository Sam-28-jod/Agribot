import { useState, useEffect } from "react";

interface WeatherData {
  temperature: number;
  humidity: number;
  windSpeed: number;
  condition: 'sunny' | 'cloudy' | 'rainy';
  forecast: string;
}

export function useWeatherData(lat?: number, lon?: number) {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 28,
    humidity: 72,
    windSpeed: 12,
    condition: 'sunny',
    forecast: 'Stable'
  });

  useEffect(() => {
    let mounted = true;

    async function fetchWeather() {
      try {
        const q = lat && lon ? `?lat=${lat}&lon=${lon}` : '';
        const res = await fetch(`/api/weather${q}`);
        if (!res.ok) throw new Error('Weather API failed');
        const data = await res.json();
        if (!mounted) return;
        // Map WeatherAPI response to our shape
        const current = data.current || {};
        const forecastText = (data.forecast && data.forecast.forecastday && data.forecast.forecastday[0] && data.forecast.forecastday[0].day && data.forecast.forecastday[0].day.condition && data.forecast.forecastday[0].day.condition.text) || '';
        setWeatherData({
          temperature: current.temp_c ?? weatherData.temperature,
          humidity: current.humidity ?? weatherData.humidity,
          windSpeed: current.wind_kph ?? weatherData.windSpeed,
          condition: (current.condition && current.condition.text && current.condition.text.toLowerCase().includes('rain')) ? 'rainy' : ((current.condition && current.condition.text && current.condition.text.toLowerCase().includes('cloud')) ? 'cloudy' : 'sunny'),
          forecast: forecastText
        });
      } catch (err) {
        console.warn("Weather fetch failed, using mock", err);
      }
    }

    fetchWeather();
    const interval = setInterval(fetchWeather, 1000 * 60 * 10); // update every 10 minutes

    return () => { mounted = false; clearInterval(interval); };
  }, [lat, lon]);

  return weatherData;
}
