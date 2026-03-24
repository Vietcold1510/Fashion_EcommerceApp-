import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Heart, Star } from "lucide-react-native";
import { useCart } from "../context/CartContext";

const ProductCard = ({ item, onPress }) => {
  const { favorites, toggleFavorite } = useCart();
  const isFavorite = favorites.includes(item.id);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="contain"
        />
        <TouchableOpacity
          style={styles.wishlistBtn}
          onPress={() => toggleFavorite(item)}
        >
          <Heart
            size={18}
            color={isFavorite ? "#FF4D4D" : "#000"}
            fill={isFavorite ? "#FF4D4D" : "none"}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.name}>
          {item.title}
        </Text>
        <Text style={styles.price}>${item.price.toFixed(2)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { flex: 0.5, margin: 8, backgroundColor: "#FFF" },
  imageContainer: {
    backgroundColor: "#F5F5F5",
    borderRadius: 20,
    height: 180,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "80%", height: "80%" },
  wishlistBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "#FFF",
    padding: 6,
    borderRadius: 15,
  },
  info: { paddingVertical: 10 },
  name: { fontSize: 14, fontWeight: "600" },
  price: { fontSize: 15, fontWeight: "bold", color: "#FF4D4D" },
});
export default ProductCard;
