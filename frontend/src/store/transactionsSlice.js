import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const fetchTransactions = createAsyncThunk('transactions/fetch', async (_, thunkAPI)=>{
  const res = await fetch(API + '/transactions');
  return res.json();
});

export const addTransaction = createAsyncThunk('transactions/add', async (data)=>{
  const res = await fetch(API + '/transactions', {
    method: 'POST',
    headers: { 'Content-Type':'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
});

export const deleteTransaction = createAsyncThunk('transactions/delete', async (id)=>{
  await fetch(API + '/transactions/' + id, { method: 'DELETE' });
  return id;
});

const slice = createSlice({
  name: 'transactions',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder)=>{
    builder
      .addCase(fetchTransactions.fulfilled, (state, action)=>{ state.items = action.payload; state.status = 'succeeded'; })
      .addCase(fetchTransactions.pending, (state)=>{ state.status = 'loading'; })
      .addCase(fetchTransactions.rejected, (state, action)=>{ state.status = 'failed'; state.error = action.error.message; })
      .addCase(addTransaction.fulfilled, (state, action)=>{ state.items.unshift(action.payload); })
      .addCase(deleteTransaction.fulfilled, (state, action)=>{ state.items = state.items.filter(t=> t._id !== action.payload); });
  }
});

export default slice.reducer;