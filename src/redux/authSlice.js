import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
  email: localStorage.getItem('email') || "",
  userId: localStorage.getItem('userId') || "",
  firstName: localStorage.getItem('firstName') || "",
  lastName: localStorage.getItem('lastName') || "",
  role: localStorage.getItem('role') || "",
};


const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.email = action.payload.email;
      state.userId = action.payload.userId;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.role = action.payload.role;
      
      // Store in localStorage
      localStorage.setItem('token', action.payload.token);
      localStorage.setItem('email', action.payload.email);
      localStorage.setItem('userId', action.payload.userId);
      localStorage.setItem('firstName', action.payload.firstName);
      localStorage.setItem('lastName', action.payload.lastName);
      localStorage.setItem('role', action.payload.role);
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.email = null;
      state.userId = null;
      state.firstName = null;
      state.lastName = null;
      state.role = null;
      
      // Clear localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('email');
      localStorage.removeItem('userId');
      localStorage.removeItem('firstName');
      localStorage.removeItem('lastName');
      localStorage.removeItem('role');
    },
    updateUserProfile: (state, action) => {
      // For profile updates
      if (action.payload.firstName) {
        state.firstName = action.payload.firstName;
        localStorage.setItem('firstName', action.payload.firstName);
      }
      if (action.payload.lastName) {
        state.lastName = action.payload.lastName;
        localStorage.setItem('lastName', action.payload.lastName);
      }
      if (action.payload.email) {
        state.email = action.payload.email;
        localStorage.setItem('email', action.payload.email);
      }
    },
  },
});

export const { loginSuccess, logout, updateUserProfile } = authSlice.actions;
export default authSlice.reducer;