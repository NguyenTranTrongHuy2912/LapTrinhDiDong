import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Drink } from "../component/DrinkCard";

type CartState = { items: Drink[] }

const initialState: CartState = { items: [] }

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Drink>) => {
            const exists = state.items.some((i) => i.id === action.payload.id)
            if (!exists) state.items.push(action.payload);
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((i) => i.id !== action.payload)
        },
    }
})

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;