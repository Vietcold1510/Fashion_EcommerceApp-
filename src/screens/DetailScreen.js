import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import {
  ChevronLeft,
  ShoppingBag,
  Plus,
  Minus,
  Star,
} from "lucide-react-native";
import { useCart } from "../context/CartContext";

export default function DetailScreen({ route, navigation }) {
  // Lấy dữ liệu sản phẩm truyền từ HomeScreen sang
  const { product } = route.params;

  // Sử dụng context để gọi hàm thêm vào giỏ
  const { addToCart } = useCart();

  // State quản lý số lượng tại chỗ (Ví dụ bấm lên 6 cái)
  const [quantity, setQuantity] = useState(1);

  // Hàm xử lý khi nhấn "Thêm vào giỏ"
  const handleAddToCart = () => {
    // Gửi kèm số lượng đã chọn vào hàm addToCart
    addToCart({ ...product, quantity });
    Alert.alert("Thành công", `Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
  };

  // Hàm xử lý khi nhấn "Thanh toán ngay"
  const handleBuyNow = () => {
    addToCart({ ...product, quantity });
    navigation.navigate("Checkout");
  };

  return (
    <SafeAreaView style={[styles.container, { marginTop: 30 }]}>
      {/* 1. Header Navigation */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.iconBtn}
        >
          <ChevronLeft size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Chi tiết sản phẩm</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("Cart")}
          style={styles.iconBtn}
        >
          <ShoppingBag size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 2. Ảnh sản phẩm lớn */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.image }}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        {/* 3. Thông tin chi tiết */}
        <View style={styles.content}>
          <Text style={styles.category}>{product.category.toUpperCase()}</Text>
          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <View style={styles.ratingBox}>
              <Star size={16} color="#FFD700" fill="#FFD700" />
              <Text style={styles.ratingText}>
                {product.rating.rate} ({product.rating.count})
              </Text>
            </View>
          </View>

          <Text style={styles.description}>{product.description}</Text>

          {/* 4. Bộ chọn số lượng (Số lượng bấm lên 6 cái ở đây) */}
          <View style={styles.quantitySection}>
            <Text style={styles.sectionLabel}>Số lượng:</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.qtyBtn}
              >
                <Minus size={20} color="#000" />
              </TouchableOpacity>

              <Text style={styles.qtyValue}>{quantity}</Text>

              <TouchableOpacity
                onPress={() => setQuantity(quantity + 1)}
                style={styles.qtyBtn}
              >
                <Plus size={20} color="#000" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* 5. Footer Buttons: Giỏ hàng & Thanh toán */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.addToCartBtn} onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>THÊM GIỎ HÀNG</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyNowBtn} onPress={handleBuyNow}>
          <Text style={styles.buyNowText}>MUA NGAY</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: "bold", color: "#333" },
  iconBtn: { padding: 5 },

  imageContainer: {
    width: "100%",
    height: 350,
    backgroundColor: "#F8F8F8",
    justifyContent: "center",
    alignItems: "center",
  },
  mainImage: { width: "85%", height: "85%" },

  content: { padding: 20 },
  category: {
    color: "#888",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 5,
  },
  title: { fontSize: 22, fontWeight: "bold", color: "#1A1A1A", lineHeight: 28 },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },
  price: { fontSize: 26, fontWeight: "bold", color: "#FF4D4D" },
  ratingBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F0F0F0",
    padding: 8,
    borderRadius: 10,
  },
  ratingText: { marginLeft: 5, fontWeight: "600", color: "#444" },

  description: {
    fontSize: 15,
    color: "#666",
    lineHeight: 22,
    marginBottom: 25,
  },

  quantitySection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
  },
  sectionLabel: { fontSize: 17, fontWeight: "bold", color: "#1A1A1A" },
  quantityRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: 15,
    padding: 5,
  },
  qtyBtn: { padding: 10 },
  qtyValue: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 15,
    color: "#000",
  },

  footer: {
    flexDirection: "row",
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    backgroundColor: "#FFF",
  },
  addToCartBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
    marginRight: 10,
  },
  addToCartText: { fontWeight: "bold", fontSize: 15, color: "#000" },
  buyNowBtn: {
    flex: 1,
    backgroundColor: "#1A1A1A",
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: "center",
  },
  buyNowText: { color: "#FFF", fontWeight: "bold", fontSize: 15 },
});
