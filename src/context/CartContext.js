import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [favorites, setFavorites] = useState([]);

  // 1. Hàm Thêm vào giỏ hàng (Xử lý số lượng truyền từ DetailScreen)
  const addToCart = (product) => {
    setCartItems((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      // Lấy số lượng đã chọn (ví dụ: 6), nếu không có thì mặc định là 1
      const quantityToAdd = product.quantity || 1;

      if (exist) {
        // Nếu đã có: Cộng thêm số lượng mới vào số lượng hiện tại
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item,
        );
      }

      // Nếu chưa có: Thêm mới sản phẩm kèm số lượng đã chọn
      return [...prev, { ...product, quantity: quantityToAdd }];
    });
  };

  // 2. Hàm Xóa sản phẩm & Bỏ tim đồng bộ
  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setFavorites((prev) => prev.filter((favId) => favId !== id));
  };

  // 3. Hàm Thả tim (Mặc định thêm 1 vào giỏ khi nhấn tim ở Home)
  const toggleFavorite = (product) => {
    const isFav = favorites.includes(product.id);
    if (isFav) {
      setFavorites((prev) => prev.filter((id) => id !== product.id));
      removeFromCart(product.id);
    } else {
      setFavorites((prev) => [...prev, product.id]);
      addToCart({ ...product, quantity: 1 });
    }
  };

  // 4. Hàm cập nhật số lượng (Tăng/Giảm trong trang Cart)
  const updateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item,
      ),
    );
  };

  // --- LOGIC TÍNH TOÁN HIỂN THỊ TRÊN ICON & BILL ---

  // TỔNG SỐ LƯỢNG: Dùng reduce để cộng dồn quantity
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // TỔNG TIỀN: Giá tiền x Số lượng
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

   // Xóa sạch giỏ hàng
  const clearCart = () => {
  setCartItems([]);
};

  return (
    <CartContext.Provider
      value={{
        cartItems,
        favorites,
        addToCart,
        removeFromCart,
        toggleFavorite,
        updateQuantity,
        totalPrice,
        totalItems,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
