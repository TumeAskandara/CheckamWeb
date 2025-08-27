import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  visible: false,
  // You can add more teacher-specific state here as needed
};

const teacherSlice = createSlice({
  name: 'teacher',
  initialState,
  reducers: {
    showSidebar: (state) => {
      state.visible = true;
    },
    hideSidebar: (state) => {
      state.visible = false;
    },
    // You can add more teacher-specific reducers here
  },
});

export const { showSidebar, hideSidebar } = teacherSlice.actions;
export default teacherSlice.reducer;