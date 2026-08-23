import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { selectTheme } from '../store/slices/themeSlice'

// Renders nothing — just syncs the Redux theme value to the DOM + localStorage.
export default function ThemeEffect() {
  const theme = useSelector(selectTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('surya-theme', theme)
  }, [theme])

  return null
}
