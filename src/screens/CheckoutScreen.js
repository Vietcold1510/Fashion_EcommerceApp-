import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
  ScrollView,
} from "react-native";
import { ChevronLeft } from "lucide-react-native";
import { useCart } from "../context/CartContext";

export default function CheckoutScreen({ navigation }) {
  const [info, setInfo] = useState({ name: "", email: "", address: "" });

  // Lấy thêm hàm clearCart từ Context
  const { totalPrice, clearCart } = useCart();

  const handleFinish = () => {
    // 1. Kiểm tra Validate cơ bản
    if (!info.name.trim() || !info.email.trim() || !info.address.trim()) {
      return Alert.alert(
        "Thông báo",
        "Vui lòng nhập đầy đủ thông tin giao hàng!",
      );
    }

    // Kiểm tra định dạng email đơn giản
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(info.email)) {
      return Alert.alert("Lỗi", "Định dạng email không hợp lệ!");
    }

    // 2. Hiển thị thông báo thành công
    Alert.alert(
      "Thành công",
      "Đơn hàng của bạn đã được ghi nhận. Cảm ơn bạn đã mua sắm!",
      [
        {
          text: "Đồng ý",
          onPress: () => {
            // 3. QUAN TRỌNG: Reset lại giỏ hàng về rỗng
            clearCart();

            // 4. Quay về màn hình đầu tiên (Home)
            navigation.popToTop();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={[styles.container, { marginTop: 30 }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <ChevronLeft size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thông tin thanh toán</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={{ padding: 20 }}>
        {/* Tóm tắt đơn hàng */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Tổng cộng cần thanh toán:</Text>
          <Text style={styles.summaryPrice}>${totalPrice.toFixed(2)}</Text>
        </View>

        {/* Form nhập liệu */}
        <View style={styles.form}>
          <Text style={styles.label}>Họ và tên</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập tên người nhận"
            placeholderTextColor="#AAA"
            value={info.name}
            onChangeText={(t) => setInfo({ ...info, name: t })}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="example@gmail.com"
            placeholderTextColor="#AAA"
            keyboardType="email-address"
            value={info.email}
            onChangeText={(t) => setInfo({ ...info, email: t })}
          />

          <Text style={styles.label}>Địa chỉ giao hàng</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Số nhà, tên đường, phường/xã..."
            placeholderTextColor="#AAA"
            multiline={true}
            numberOfLines={3}
            value={info.address}
            onChangeText={(t) => setInfo({ ...info, address: t })}
          />
        </View>

        {/* Nút xác nhận */}
        <TouchableOpacity style={styles.btn} onPress={handleFinish}>
          <Text style={styles.btnText}>XÁC NHẬN THANH TOÁN</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.cancelBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelText}>Quay lại giỏ hàng</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
  },
  headerTitle: { fontSize: 18, fontWeight: "bold" },
  backBtn: { padding: 5 },

  summaryCard: {
    backgroundColor: "#F8F9FA",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#EEE",
  },
  summaryLabel: { color: "#666", fontSize: 14 },
  summaryPrice: {
    fontSize: 32,
    fontWeight: "900",
    color: "#000",
    marginTop: 5,
  },

  form: { marginBottom: 20 },
  label: { fontSize: 15, fontWeight: "600", color: "#333", marginTop: 15 },
  input: {
    backgroundColor: "#F5F5F5",
    padding: 15,
    borderRadius: 12,
    marginTop: 8,
    fontSize: 16,
    color: "#000",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },

  btn: {
    backgroundColor: "#000",
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  btnText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },

  cancelBtn: {
    marginTop: 20,
    padding: 15,
    alignItems: "center",
    marginBottom: 40,
  },
  cancelText: { color: "#888", fontSize: 14, textDecorationLine: "underline" },
});
