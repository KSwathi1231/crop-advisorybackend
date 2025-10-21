

export default function getWeatherSummary(cropName) {
  const currentWeather = {
    temp: 29,
    humidity: 77,
    rain: true
  };

  const cropWeatherMap = {
    rice: { temp: [25, 30], humidity: 'high', rain: true },
    wheat: { temp: [10, 25], humidity: 'low', rain: false },
    maize: { temp: [20, 30], humidity: 'moderate', rain: false },
    // ... add more crops
  };

  const ideal = cropWeatherMap[cropName.toLowerCase()];
  if (!ideal) return "No weather data available.";

  const tempMatch = currentWeather.temp >= ideal.temp[0] && currentWeather.temp <= ideal.temp[1];
  const humidityMatch = ideal.humidity === 'high' ? currentWeather.humidity > 70 : ideal.humidity === 'low' ? currentWeather.humidity < 50 : true;
  const rainMatch = ideal.rain === currentWeather.rain;

  if (tempMatch && humidityMatch && rainMatch) {
    return "✅ Current weather is suitable for this crop.";
  } else {
    return "⚠️ Current weather may not be ideal. Monitor conditions closely.";
  }
}
