import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Drink } from '../components/DrinkCard';

type CartState = { items: Drink[] };

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Drink>) => {
            const exists = state.items.some((i) => i.id === action.payload.id);
            if (!exists) state.items.push(action.payload);
        },
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((i) => i.id !== action.payload);
        },
    },
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;

//Cau 10
type StateWithCart = { cart: CartState };

export const selectCartCount = (state: StateWithCart) => state.cart.items.length;

export const selectCartTotal = (state: StateWithCart) =>
    state.cart.items.reduce((sum, item) => sum + item.price, 0);

