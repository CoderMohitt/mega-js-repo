import { create } from "zustand";

const useCartStore = create((set) => ({
    cart: [],

    addToCart: (id, title, price, image) => set((state) => {
        const existing = state.cart.find((item) => item.id === id)

        if(existing) {
            const updatedCart = state.cart.map((item) => item.id === id ? {...item, qty: item.qty + 1} : item)
            return {cart: updatedCart}
        }

        return {cart: [...state.cart, {id, title, price, image, qty: 1}]}
    })
}))

export default useCartStore