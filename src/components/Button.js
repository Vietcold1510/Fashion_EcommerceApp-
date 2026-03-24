import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

const Button = ({ title, onPress, type = "primary", style }) => {
  const isSecondary = type === "secondary";
  return (
    <TouchableOpacity
      style={[styles.btn, isSecondary ? styles.btnSec : styles.btnPri, style]}
      onPress={onPress}
    >
      <Text
        style={[styles.text, isSecondary ? styles.textSec : styles.textPri]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btn: {
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPri: { backgroundColor: "#1A1A1A" },
  btnSec: { backgroundColor: "#FFF", borderWidth: 1, borderColor: "#1A1A1A" },
  text: { fontWeight: "bold", fontSize: 16 },
  textPri: { color: "#FFF" },
  textSec: { color: "#1A1A1A" },
});

export default Button;
