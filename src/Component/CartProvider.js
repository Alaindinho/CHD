import { createContext, useContext, useEffect, useState } from "react"

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
    // const [cartItems, setCartItems] = useState([]);

    const [cartItems, setCartItems] = useState(() => {
        const storedcart = localStorage.getItem('cartItems');
        return storedcart ? JSON.parse(storedcart) : [];
    });

    // Synchroniser cartItems avec localStorage à chaque changement
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]); // Cela sera exécuté chaque fois que cartItems change

    const addToCart = (product) => {
        setCartItems(
            prevcartItems => {
                const indexItem = prevcartItems.findIndex(Item => Item.ProductID === product.ProductID);
                let updatedCartItems;
                if (indexItem === -1) {
                    updatedCartItems = [...prevcartItems, { ...product, Quantity: 1 }];
                } else {
                    updatedCartItems = [...prevcartItems];
                    updatedCartItems[indexItem].Quantity += 1;
                }

                // Enregistres les nouveaux articles du panier dans localStorage
                localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));

                return updatedCartItems;
            }
        );
    };

    const removeFromCart = (ProductID) => {
        setCartItems(prevcartItems => {
            const updatedCartItems = prevcartItems.filter(item => item.ProductID !== ProductID)

            // Met à jour le localStorage après la suppression
            localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));

            return updatedCartItems;
        });
    };

    const updateQuantity = (ProductID, Quantity) => {
        setCartItems(prevcartItems => {
            const updatedCartItems = prevcartItems.map(item => item.ProductID === ProductID ? { ...item, Quantity } : item);

            // Met à jour le localStorage après modification de la quantité
            localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));

            return updatedCartItems;
        });
    };

    return (
        <CartContext.Provider value={{ setCartItems, cartItems, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    );
};