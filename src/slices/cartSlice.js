import { createSlice } from "@reduxjs/toolkit";
import { toast } from 'react-hot-toast'

const initialState = {
    cart: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : [],
    total: localStorage.getItem("total") ? JSON.parse(localStorage.getItem("total")) : 0,
    totalItems: localStorage.getItem("totalItems")
        ? JSON.parse(localStorage.getItem("totalItems"))
        : 0,



}
const cartSlice = createSlice({
    name: "cart",
    initialState: initialState,
    reducers: {
        addToCart(state, action) {
            const course = action.payload
            console.log(course, "in the  cart slice")
            // find karna hai ki cart me item hai ki nahi
            const index = state.cart.findIndex((item) => item._id === course._id)
            console.log(index, "printing th eindedcc")

            if (index >= 0) {
                //course alredy exists in the cart so no need to add
                toast.error("course already in cart")
                return
            }
            console.log("index wali line ke niche")
            //course cart me nahi hai
            state.cart.push(course)
            state.totalItems++;
            state.total += course.price
            //update the local storage
            localStorage.setItem("cart", JSON.stringify(state.cart))
            localStorage.setItem("total", JSON.stringify(state.total))
            localStorage.setItem("totalItems", JSON.stringify(state.totalItems))
            toast.success("course added to cart")


        },
        removeFromCart: (state, action) => {
            const courseId = action.payload
            const index = state.cart.findIndex((item) =>
                item._id === courseId
            )
            if (index >= 0) {
                state.totalItems--;
                state.total -= state.cart[index].price
                state.cart.splice(index, 1)
                localStorage.setItem("cart", JSON.stringify(state.cart))
                localStorage.setItem("total", JSON.stringify(state.total))
                localStorage.setItem("totalItems", JSON.stringify(state.totalItems))
                // show toast
                toast.success("Course removed from cart")


            }



        },
        resetCart: (state, action) => {
            state.cart = []
            state.total = 0
            state.totalItems = 0
            localStorage.removeItem("cart")
            localStorage.removeItem("total")
            localStorage.removeItem("totalItems")


        }
    }

})
export const { addToCart, removeFromCart, resetCart } = cartSlice.actions;
export default cartSlice.reducer;