import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // { id, name, price, image, qty }
  isCartOpen: false,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action) {
      const dish = action.payload
      const existing = state.items.find((i) => i.id === dish.id)
      if (existing) {
        existing.qty += 1
      } else {
        state.items.push({ ...dish, qty: 1 })
      }
      state.isCartOpen = true
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    updateQty(state, action) {
      const { id, qty } = action.payload
      if (qty <= 0) {
        state.items = state.items.filter((i) => i.id !== id)
        return
      }
      const item = state.items.find((i) => i.id === id)
      if (item) item.qty = qty
    },
    clearCart(state) {
      state.items = []
    },
    setCartOpen(state, action) {
      state.isCartOpen = action.payload
    },
  },
})

export const { addItem, removeItem, updateQty, clearCart, setCartOpen } = cartSlice.actions

export const selectCartItems = (state) => state.cart.items
export const selectIsCartOpen = (state) => state.cart.isCartOpen
export const selectCartTotalCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.qty, 0)
export const selectCartTotalPrice = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.qty * i.price, 0)

export default cartSlice.reducer
