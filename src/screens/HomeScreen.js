import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { Search, ShoppingBag, X } from "lucide-react-native";
import axiosInstance from "../api/axiosInstance";

// Components & Context
import ProductCard from "../components/ProductCard";
import CategoryItem from "../components/CategoryItem";
import { useCart } from "../context/CartContext";

const CATEGORIES = [
  {
    id: 1,
    name: "Tất cả",
    apiName: "all",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200",
  },
  {
    id: 2,
    name: "Nữ",
    apiName: "women's clothing",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=200",
  },
  {
    id: 3,
    name: "Nam",
    apiName: "men's clothing",
    image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=200",
  },
  {
    id: 4,
    name: "Đồ điện",
    apiName: "electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=200",
  },
  {
    id: 5,
    name: "Trang sức",
    apiName: "jewelery",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200",
  },
];

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [displayProducts, setDisplayProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const { totalItems } = useCart();

  // Gọi API bằng Axios Instance
  useEffect(() => {
    axiosInstance
      .get("/products")
      .then((res) => {
        setProducts(res.data);
        setDisplayProducts(res.data);
      })
      .catch((err) => console.error("Lỗi API:", err.message))
      .finally(() => setLoading(false));
  }, []);

  // Logic Lọc & Tìm kiếm kết hợp
  useEffect(() => {
    let result = products;
    if (activeTab !== "all") {
      result = result.filter((p) => p.category === activeTab);
    }
    if (search.trim() !== "") {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    }
    setDisplayProducts(result);
  }, [activeTab, search, products]);

  // CHỈ CHỨA BANNER VÀ DANH MỤC (Vì chúng cuộn theo danh sách)
  const renderBannerAndCategory = () => (
    <View>
      {/* Banner */}
      <View style={styles.banner}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerTag}>NEW ARRIVALS</Text>
          <Text style={styles.bannerTitle}>20% OFF</Text>
          <TouchableOpacity style={styles.shopBtn}>
            <Text style={styles.shopBtnText}>MUA NGAY</Text>
          </TouchableOpacity>
        </View>
        <Image
          source={{
            uri: "https://images.unsplash.com/photo-1529133039941-7f169c21ea35?w=400",
          }}
          style={styles.bannerImg}
        />
      </View>

      {/* Danh mục */}
      <Text style={styles.sectionTitle}>Danh mục</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.catScroll}
      >
        {CATEGORIES.map((cat) => (
          <CategoryItem
            key={cat.id}
            label={cat.name}
            image={cat.image}
            isActive={activeTab === cat.apiName}
            onPress={() => setActiveTab(cat.apiName)}
          />
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Sản phẩm phổ biến</Text>
    </View>
  );

  if (loading)
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );

  return (
    <SafeAreaView style={[styles.container, { marginTop: 30 }]}>
      {/* 1. Header Cố định (Để không bị mất focus khi gõ search) */}
      <View style={styles.topHeader}>
        <Text style={styles.logo}>N</Text>
        <TouchableOpacity onPress={() => navigation.navigate("Cart")}>
          <ShoppingBag size={26} color="#000" />
          {totalItems > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {totalItems > 99 ? "99+" : totalItems}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* 2. Thanh Search Cố định (Sửa lỗi gõ 1 chữ) */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchInner}>
          <Search size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            placeholder="Tìm kiếm sản phẩm..."
            style={styles.searchField}
            value={search}
            onChangeText={(text) => setSearch(text)}
            placeholderTextColor="#BBB"
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <X size={18} color="#999" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* 3. Danh sách sản phẩm cuộn */}
      <FlatList
        data={displayProducts}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate("Detail", { product: item })}
          />
        )}
        ListHeaderComponent={renderBannerAndCategory}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF" },
  loading: { flex: 1, justifyContent: "center", alignItems: "center" },
  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    alignItems: "center",
  },
  logo: { fontSize: 32, fontWeight: "900" },

  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF4D4D",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#FFF",
    paddingHorizontal: 2,
  },
  badgeText: { color: "#FFF", fontSize: 10, fontWeight: "bold" },

  banner: {
    backgroundColor: "#F0F4F7",
    margin: 20,
    borderRadius: 25,
    flexDirection: "row",
    height: 150,
    overflow: "hidden",
  },
  bannerContent: { flex: 1.2, padding: 25, justifyContent: "center" },
  bannerTag: { fontSize: 10, color: "#666", fontWeight: "bold" },
  bannerTitle: { fontSize: 28, fontWeight: "900", marginVertical: 4 },
  shopBtn: {
    backgroundColor: "#000",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  shopBtnText: { color: "#FFF", fontSize: 10, fontWeight: "bold" },
  bannerImg: { flex: 0.8, height: "100%" },

  searchWrapper: { paddingHorizontal: 20, marginBottom: 15 },
  searchInner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F6F6F6",
    paddingHorizontal: 15,
    height: 50,
    borderRadius: 15,
  },
  searchIcon: { marginRight: 10 },
  searchField: { flex: 1, fontSize: 16, color: "#333" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 20,
    marginVertical: 10,
  },
  catScroll: { paddingLeft: 20, paddingBottom: 10 },
});
