import React from "react";
import { TouchableOpacity, Text, StyleSheet, View, Image } from "react-native";

const CategoryItem = ({ label, image, isActive, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.circle, isActive && styles.activeCircle]}>
        <Image source={{ uri: image }} style={styles.categoryImage} />
      </View>
      <Text style={[styles.label, isActive && styles.activeLabel]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: "center", marginRight: 20 },
  circle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#F5F5F5",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
    overflow: "hidden",
  },
  activeCircle: {
    borderColor: "#000",
    backgroundColor: "#FFF",
  },
  categoryImage: {
    width: "100%",
    height: "100%",
    opacity: 0.9, 
  },
  label: {
    marginTop: 8,
    fontSize: 13,
    color: "#888",
    fontWeight: "500",
  },
  activeLabel: {
    color: "#000",
    fontWeight: "bold",
  },
});

export default CategoryItem;
