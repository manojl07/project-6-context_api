import React, { createContext, useEffect, useState } from 'react'

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || 'light'
  });

  const toggleTheme =  ()  => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
  };

  useEffect(() => {
    localStorage.setItem("theme", theme)
  }, [theme])
  

  return (
    <ThemeContext.Provider value={{theme, toggleTheme}}>
      <div className={theme === 'dark' ? 'dark' : ''}>
        <div className='min-h-screen bg-gray-300 dark:bg-gray-900 text-black dark:text-white'>
          {children}
        </div>
      </div>
    </ThemeContext.Provider>
  )
}
