import { createSlice } from '@reduxjs/toolkit';

const quoteSlice = createSlice({
  name: 'quote',
  initialState: { list: [] },
  reducers: {},
});

export default quoteSlice.reducer;
