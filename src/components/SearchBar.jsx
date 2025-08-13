import React, { useState, useContext, useEffect } from 'react'
import { WeatherContext } from '../context/WeatherContext'

export default function SearchBar() {
  const { fetchWeather, fetchSuggestions, suggestions } = useContext(WeatherContext)
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        fetchSuggestions(query.trim())
      } else {
        fetchSuggestions('')
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [query, fetchSuggestions])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      fetchWeather(query.trim())
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    fetchWeather(suggestion)
    setShowSuggestions(false)
  }

  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-bar">
        <input
          type="text"
          placeholder="Enter city name"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
        />
        <button type="submit">Search</button>
      </form>
      {showSuggestions && suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((suggestion, idx) => (
            <li 
              key={idx} 
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}