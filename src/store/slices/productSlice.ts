import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'product',
  initialState: { list: [] },
  reducers: {},
});

export default productSlice.reducer;
