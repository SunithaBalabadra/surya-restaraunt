import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { registerUser, loginUser, getMe } from '../../api/client'

const TOKEN_KEY = 'surya-token'

const initialState = {
  user: null,
  token: typeof window !== 'undefined' ? window.localStorage.getItem(TOKEN_KEY) : null,
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
}

export const register = createAsyncThunk('auth/register', async (payload, { rejectWithValue }) => {
  try {
    return await registerUser(payload)
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

export const login = createAsyncThunk('auth/login', async (payload, { rejectWithValue }) => {
  try {
    return await loginUser(payload)
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { getState, rejectWithValue }) => {
  try {
    const { token } = getState().auth
    if (!token) throw new Error('No token')
    const data = await getMe(token)
    return data.user
  } catch (err) {
    return rejectWithValue(err.message)
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout(state) {
      state.user = null
      state.token = null
      state.status = 'idle'
      state.error = null
      window.localStorage.removeItem(TOKEN_KEY)
    },
    clearAuthError(state) {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        window.localStorage.setItem(TOKEN_KEY, action.payload.token)
      })
      .addCase(register.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Could not create account.'
      })
      .addCase(login.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload.user
        state.token = action.payload.token
        window.localStorage.setItem(TOKEN_KEY, action.payload.token)
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload || 'Could not log in.'
      })
      .addCase(fetchMe.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(fetchMe.rejected, (state) => {
        // Token invalid/expired — clear it so the app treats the user as logged out.
        state.user = null
        state.token = null
        window.localStorage.removeItem(TOKEN_KEY)
      })
  },
})

export const { logout, clearAuthError } = authSlice.actions

export const selectAuthUser = (state) => state.auth.user
export const selectAuthToken = (state) => state.auth.token
export const selectIsLoggedIn = (state) => Boolean(state.auth.token)
export const selectAuthStatus = (state) => state.auth.status
export const selectAuthError = (state) => state.auth.error

export default authSlice.reducer
