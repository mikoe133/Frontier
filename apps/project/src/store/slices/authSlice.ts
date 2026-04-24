import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthState, User } from '@/types/auth';

const initialState: AuthState = {
  token: null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: User }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    clearCredentials(state) {
      state.token = null;
      state.user = null;
    },
  },
  selectors: {
    selectIsAuthenticated: (state) => !!state.token,
    selectUser: (state) => state.user,
    selectToken: (state) => state.token,
  },
});

export const { setCredentials, clearCredentials } = authSlice.actions;
export const { selectIsAuthenticated, selectUser, selectToken } = authSlice.selectors;
export default authSlice.reducer;
