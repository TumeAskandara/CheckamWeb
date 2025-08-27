import { configureStore } from '@reduxjs/toolkit';
import adminReducer from './adminSlice';
import authReducer from './authSlice';
import businessReducer from './businessSlice';

const store = configureStore({
  reducer: {
    admin: adminReducer,
    auth: authReducer,
    business: businessReducer,
  },
});

export default store;