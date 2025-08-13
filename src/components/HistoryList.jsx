import React, { useContext } from 'react'
import { WeatherContext } from '../context/WeatherContext'

export default function HistoryList() {
  const { history, fetchWeather } = useContext(WeatherContext)
  if (!history.length) return null

  return (
    <div className="history">
      <h3>Recent Searches</h3>
      <ul>
        {history.map((city, idx) => (
          <li key={idx}>
            <button onClick={() => fetchWeather(city)}>{city}</button>
          </li>
        ))}
      </ul>
    </div>
  )
}