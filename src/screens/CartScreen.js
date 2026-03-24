import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Trash2, Plus, Minus, ChevronLeft } from "lucide-react-native";
import { useCart } from "../context/CartContext";

export default function CartScreen({ navigation }) {
  const { cartItems, updateQuantity, removeFromCart, totalPrice } = useCart();

  return (
    <SafeAreaView style={[styles.container, { marginTop: 30 }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Giỏ hàng</Text>
        <View style={{ width: 28 }} />
      </View>

      <FlatList
        data={cartItems}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: item.image }}
              style={styles.img}
              resizeMode="contain"
            />
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text numberOfLines={1} style={{ fontWeight: "bold" }}>
                {item.title}
              </Text>
              <Text style={{ color: "red" }}>${item.price}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity onPress={() => updateQuantity(item.id, -1)}>
                  <Minus size={18} />
                </TouchableOpacity>
                <Text style={{ marginHorizontal: 15 }}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, 1)}>
                  <Plus size={18} />
                </TouchableOpacity>
              </View>
            </View>
            <TouchableOpacity onPress={() => removeFromCart(item.id)}>
              <Trash2 color="red" size={20} />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.footer}>
        <Text style={{ fontSize: 18 }}>
          Tổng cộng:{" "}
          <Text style={{ fontWeight: "bold" }}>${totalPrice.toFixed(2)}</Text>
        </Text>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={{ color: "#FFF", fontWeight: "bold" }}>THANH TOÁN</Text>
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
    padding: 20,
    alignItems: "center",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  card: {
    flexDirection: "row",
    padding: 15,
    marginHorizontal: 20,
    backgroundColor: "#F9F9F9",
    borderRadius: 15,
    marginBottom: 10,
    alignItems: "center",
  },
  img: { width: 60, height: 60 },
  qtyRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  footer: { padding: 25, borderTopWidth: 1, borderColor: "#EEE" },
  btn: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: "center",
  },
});
