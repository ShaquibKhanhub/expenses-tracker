import { configureStore } from '@reduxjs/toolkit'
import transactionsReducer from './store/transactionsSlice'

export default configureStore({
  reducer: {
    transactions: transactionsReducer
  }
})