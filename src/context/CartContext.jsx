import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

const [cart, setCart] = useState([]);

const addToCart = (product) => {
setCart([...cart, { ...product, qty: 1 }]);
};

const removeFromCart = (index) => {
const newCart = cart.filter((_, i) => i !== index);
setCart(newCart);
};

const increaseQty = (index) => {
const newCart = [...cart];
newCart[index].qty += 1;
setCart(newCart);
};

const decreaseQty = (index) => {
const newCart = [...cart];
if(newCart[index].qty > 1){
newCart[index].qty -= 1;
}
setCart(newCart);
};

const clearCart = () => {
setCart([]);
};

return (
<CartContext.Provider value={{
cart,
addToCart,
removeFromCart,
increaseQty,
decreaseQty,
clearCart
}}>
{children}
</CartContext.Provider>
);

};