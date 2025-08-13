import React, { createContext, useState, useEffect } from 'react'

export const WeatherContext = createContext()

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [suggestions, setSuggestions] = useState([])
  const [theme, setTheme] = useState('light')

  const fetchWeather = async (city) => {
    if (!city) return
    setLoading(true)
    setError(null)

    try {
      const apiKey = '8db4c5beb094f5fa206221ab8ccdccbc'
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`
      )

      if (!res.ok) {
        setWeatherData(null)
        setError('City not found')
        return
      }

      const data = await res.json()
      setWeatherData(data)

      setHistory((prev) => {
        const cleaned = prev.filter((c) => c.toLowerCase() !== city.toLowerCase())
        return [city, ...cleaned].slice(0, 5)
      })
    } catch (err) {
      setWeatherData(null)
      setError('Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const fetchSuggestions = async (query) => {
    if (!query) {
      setSuggestions([])
      return
    }
    
    try {
      const apiKey = '8db4c5beb094f5fa206221ab8ccdccbc'
      const res = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${apiKey}`
      )
      const data = await res.json()
      setSuggestions(data.map(item => `${item.name}, ${item.country}`))
    } catch (err) {
      setSuggestions([])
    }
  }

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <WeatherContext.Provider
      value={{ 
        weatherData, 
        history, 
        loading, 
        error, 
        suggestions,
        theme,
        fetchWeather, 
        fetchSuggestions,
        toggleTheme
      }}
    >
      {children}
    </WeatherContext.Provider>
  )
}