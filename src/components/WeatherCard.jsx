import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WeatherCard({ data }) {
  if (!data) return null;

  const { name, main, weather, wind } = data;
  const condition = (weather?.[0]?.main || "").toLowerCase();
  const temp = Math.round(main?.temp);

  const getSuggestion = () => {
    if (condition.includes("rain")) return "Take an umbrella";
    if (temp < 10) return "Wear a warm jacket";
    if (temp >= 10 && temp < 20) return "Light sweater recommended";
    if (condition.includes("clear")) return "Sunglasses suggested";
    return "Dress comfortably";
  };

  const getWeatherClass = () => {
    if (condition.includes("rain") || condition.includes("drizzle"))
      return "weather-rain";
    if (condition.includes("cloud")) return "weather-cloud";
    if (condition.includes("clear") || condition.includes("sun"))
      return "weather-clear";
    if (condition.includes("snow")) return "weather-snow";
    if (condition.includes("thunder") || condition.includes("storm"))
      return "weather-storm";
    if (temp > 30) return "weather-hot";
    if (temp < 5) return "weather-cold";
    return "weather-default";
  };

  const weatherClass = getWeatherClass();

  return (
    <AnimatePresence>
      <motion.div
        className={`weather-card ${weatherClass}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        key={`${name}-${weatherClass}`}
      >
        <h2>{name}</h2>
        <p>Temp: {temp}°C</p>
        <p>Condition: {weather?.[0]?.description}</p>
        <p>Wind: {wind?.speed} m/s</p>
        <p>Humidity: {main?.humidity}%</p>
        <div className="suggestion">{getSuggestion()}</div>
      </motion.div>
    </AnimatePresence>
  );
}
