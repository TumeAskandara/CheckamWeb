import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  businesses: [],
  currentBusiness: null,
  isLoading: false,
  error: null,
  filters: {
    category: null,
    location: null,
    searchTerm: ''
  },
  pagination: {
    page: 1,
    limit: 10,
    total: 0
  }
};

const businessSlice = createSlice({
  name: 'business',
  initialState,
  reducers: {
    // Start loading
    fetchBusinessesStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    // Businesses successfully loaded
    fetchBusinessesSuccess: (state, action) => {
      state.isLoading = false;
      state.businesses = action.payload.businesses;
      state.pagination.total = action.payload.total || action.payload.businesses.length;
      state.error = null;
    },
    // Error loading businesses
    fetchBusinessesFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    // Set current business
    setCurrentBusiness: (state, action) => {
      state.currentBusiness = action.payload;
    },
    // Clear current business
    clearCurrentBusiness: (state) => {
      state.currentBusiness = null;
    },
    // Add a new business
    addBusiness: (state, action) => {
      state.businesses.unshift(action.payload); // Add to the beginning of the array
      state.pagination.total += 1;
    },
    // Update an existing business
    updateBusiness: (state, action) => {
      const index = state.businesses.findIndex(business => business._id === action.payload._id);
      if (index !== -1) {
        state.businesses[index] = action.payload;
      }
      // Also update currentBusiness if it's the same business
      if (state.currentBusiness && state.currentBusiness._id === action.payload._id) {
        state.currentBusiness = action.payload;
      }
    },
    // Delete a business
    deleteBusiness: (state, action) => {
      state.businesses = state.businesses.filter(business => business._id !== action.payload);
      state.pagination.total -= 1;
      // Clear currentBusiness if it's the deleted business
      if (state.currentBusiness && state.currentBusiness._id === action.payload) {
        state.currentBusiness = null;
      }
    },
    // Update filters
    setFilters: (state, action) => {
      state.filters = {
        ...state.filters,
        ...action.payload
      };
      // Reset to page 1 when filters change
      state.pagination.page = 1;
    },
    // Clear all filters
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.page = 1;
    },
    // Change page
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },
    // Change items per page
    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1; // Reset to page 1 when limit changes
    }
  },
});

export const {
  fetchBusinessesStart,
  fetchBusinessesSuccess,
  fetchBusinessesFailure,
  setCurrentBusiness,
  clearCurrentBusiness,
  addBusiness,
  updateBusiness,
  deleteBusiness,
  setFilters,
  clearFilters,
  setPage,
  setLimit
} = businessSlice.actions;

export default businessSlice.reducer;