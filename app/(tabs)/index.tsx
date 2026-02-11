import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { CoffeeCard } from "@/components/coffee-card";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useCart } from "@/contexts/cart-context";
import { useProducts } from "@/hooks/use-products";

export default function HomeScreen() {
  const router = useRouter();
  const { products, categories, loading, error, refresh } = useProducts();
  const { openCart } = useCart();

  const featuredProducts = products.slice(0, 4);

  if (loading && products.length === 0) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <ThemedText style={{ marginTop: 16 }}>
          Loading coffee menu...
        </ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header Banner */}
      <ThemedView style={styles.header}>
        <Image
          source="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
          style={styles.bannerImage}
          contentFit="cover"
        />
        <ThemedView style={styles.headerOverlay}>
          <ThemedText type="title" style={styles.headerTitle}>
            Bangkok Coffee
          </ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            Premium coffee from around the world
          </ThemedText>
        </ThemedView>
      </ThemedView>

      {/* Categories Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Categories
        </ThemedText>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() =>
                router.push({
                  pathname: "/menu",
                  params: { categoryId: category.id },
                })
              }
            >
              {category.image_url && (
                <Image
                  source={{ uri: category.image_url }}
                  style={styles.categoryImage}
                  contentFit="cover"
                />
              )}
              <ThemedView style={styles.categoryOverlay}>
                <ThemedText style={styles.categoryName}>
                  {category.name}
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ThemedView>

      {/* Featured Products */}
      <ThemedView style={styles.section}>
        <View style={styles.sectionHeader}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Featured coffees
          </ThemedText>
          <TouchableOpacity onPress={() => router.push("/menu")}>
            <ThemedText style={styles.seeAllText}>See All</ThemedText>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.featuredContainer}
        >
          {featuredProducts.map((product) => (
            <CoffeeCard
              key={product.id}
              product={product}
              onPress={() =>
                router.push({
                  pathname: "/product/[id]",
                  params: { id: product.id },
                })
              }
            />
          ))}
        </ScrollView>
      </ThemedView>

      {/* Quick Actions */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Quick Actions
        </ThemedText>
        <View style={styles.quickActionsContainer}>
          <TouchableOpacity
            style={styles.quickActionCard}
            onPress={() => router.push("/menu")}
          >
            <Image
              source="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=200"
              style={styles.quickActionImage}
              contentFit="cover"
            />
            <ThemedText style={styles.quickActionText}>Browse Menu</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionCard} onPress={openCart}>
            <Image
              source="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200"
              style={styles.quickActionImage}
              contentFit="cover"
            />
            <ThemedText style={styles.quickActionText}>View Cart</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      {/* Bottom spacing */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    height: 250,
    position: "relative",
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  headerOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  headerTitle: {
    color: "#fff",
    fontSize: 32,
  },
  headerSubtitle: {
    color: "#fff",
    fontSize: 16,
    opacity: 0.9,
  },
  section: {
    padding: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 22,
    marginBottom: 12,
  },
  seeAllText: {
    color: "#6F4E37",
    fontSize: 16,
    fontWeight: "600",
  },
  categoriesContainer: {
    gap: 12,
  },
  categoryCard: {
    width: 150,
    height: 100,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 12,
  },
  categoryImage: {
    width: "100%",
    height: "100%",
  },
  categoryOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  categoryName: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  featuredContainer: {
    gap: 16,
  },
  quickActionsContainer: {
    flexDirection: "row",
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    height: 120,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  quickActionImage: {
    width: "100%",
    height: "100%",
  },
  quickActionText: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.6)",
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
});
