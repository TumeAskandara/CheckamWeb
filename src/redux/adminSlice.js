import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  visible: false,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    showSidebar: (state) => {
      state.visible = true;
    },
    hideSidebar: (state) => {
      state.visible = false;
    },
  },
});

export const { showSidebar, hideSidebar } = adminSlice.actions;
export default adminSlice.reducer;
