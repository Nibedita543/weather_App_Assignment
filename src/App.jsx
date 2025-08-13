import React, { useContext, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import HistoryList from './components/HistoryList'
import ThemeToggle from './components/ThemeToggle'
import { WeatherProvider, WeatherContext } from './context/WeatherContext'
import './App.css'

function MainContent() {
  const { weatherData, loading, error, theme } = useContext(WeatherContext)

  useEffect(() => {
    document.body.className = theme
  }, [theme])

  return (
    <div className="container">
      <ThemeToggle />
      <SearchBar />
      {loading && (
        <div className="loading">
          Loading...
        </div>
      )}
      {error && <p className="error">{error}</p>}
      <WeatherCard data={weatherData} />
      <HistoryList />
    </div>
  )
}

export default function App() {
  return (
    <WeatherProvider>
      <MainContent />
    </WeatherProvider>
  )
}