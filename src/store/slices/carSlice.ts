import { createSlice } from '@reduxjs/toolkit';

const carSlice = createSlice({
  name: 'car',
  initialState: { list: [] },
  reducers: {},
});

export default carSlice.reducer;
