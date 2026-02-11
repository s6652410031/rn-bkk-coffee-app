import { Image } from "expo-image";
import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { CartItemComponent } from "@/components/cart-item";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useCart } from "@/contexts/cart-context";
import { useOrders } from "@/hooks/use-orders";

export default function CartScreen() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const { createOrder, loading: ordersLoading, error } = useOrders();

  const handleCheckout = async () => {
    const order = await createOrder();
    if (order) {
      router.push("/(tabs)/orders");
    }
  };

  if (items.length === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <Image
          source="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=200"
          style={styles.emptyImage}
          contentFit="cover"
        />
        <ThemedText style={styles.emptyText}>Your cart is empty</ThemedText>
        <ThemedText style={styles.emptySubtext}>
          Add some delicious coffee to get started
        </ThemedText>
        <TouchableOpacity
          style={styles.browseButton}
          onPress={() => router.push("/(tabs)/menu")}
        >
          <ThemedText style={styles.browseButtonText}>Browse Menu</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          Your Cart
        </ThemedText>
        <TouchableOpacity onPress={clearCart}>
          <ThemedText style={styles.clearText}>Clear All</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* Cart Items */}
      <ScrollView
        contentContainerStyle={styles.itemsContainer}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => (
          <CartItemComponent key={item.product.id} item={item} />
        ))}
      </ScrollView>

      {/* Order Summary */}
      <ThemedView style={styles.summary}>
        <ThemedView style={styles.summaryRow}>
          <ThemedText style={styles.summaryLabel}>Subtotal</ThemedText>
          <ThemedText style={styles.summaryValue}>
            ฿{totalPrice().toFixed(2)}
          </ThemedText>
        </ThemedView>
        <ThemedView style={styles.summaryRow}>
          <ThemedText style={styles.summaryLabel}>Tax (7%)</ThemedText>
          <ThemedText style={styles.summaryValue}>
            ฿{(totalPrice() * 0.07).toFixed(2)}
          </ThemedText>
        </ThemedView>
        <View style={styles.summaryDivider} />
        <ThemedView style={styles.summaryRow}>
          <ThemedText type="subtitle" style={styles.totalLabel}>
            Total
          </ThemedText>
          <ThemedText type="title" style={styles.totalValue}>
            ฿{(totalPrice() * 1.07).toFixed(2)}
          </ThemedText>
        </ThemedView>

        {/* Error Message */}
        {error && <ThemedText style={styles.errorText}>{error}</ThemedText>}

        {/* Checkout Button */}
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
          disabled={ordersLoading}
          activeOpacity={0.8}
        >
          {ordersLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <ThemedText style={styles.checkoutButtonText}>
              Place Order
            </ThemedText>
          )}
        </TouchableOpacity>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyImage: {
    width: 160,
    height: 160,
    borderRadius: 80,
    marginBottom: 24,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: "#6F4E37",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  browseButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
  },
  clearText: {
    color: "#e74c3c",
    fontSize: 14,
    fontWeight: "500",
  },
  itemsContainer: {
    padding: 16,
    paddingTop: 0,
  },
  summary: {
    backgroundColor: "#fff",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 16,
    color: "#666",
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: "500",
  },
  summaryDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 12,
  },
  totalLabel: {
    fontSize: 20,
  },
  totalValue: {
    fontSize: 24,
    color: "#6F4E37",
  },
  errorText: {
    color: "#e74c3c",
    fontSize: 14,
    textAlign: "center",
    marginTop: 8,
  },
  checkoutButton: {
    backgroundColor: "#6F4E37",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 16,
  },
  checkoutButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
