import { createSlice } from '@reduxjs/toolkit'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem('surya-theme')
  if (stored) return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const themeSlice = createSlice({
  name: 'theme',
  initialState: { value: getInitialTheme() },
  reducers: {
    toggleTheme(state) {
      state.value = state.value === 'light' ? 'dark' : 'light'
    },
    setTheme(state, action) {
      state.value = action.payload
    },
  },
})

export const { toggleTheme, setTheme } = themeSlice.actions
export const selectTheme = (state) => state.theme.value
export default themeSlice.reducer
