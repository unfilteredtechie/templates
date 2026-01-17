import { createSlice } from '@reduxjs/toolkit'
import { APP_NAME } from '../../constants'

interface AppState {
  appName: string
}

const initialState: AppState = {
  appName: APP_NAME,
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    // Add reducers here as needed in the future
  },
})

export default appSlice.reducer
