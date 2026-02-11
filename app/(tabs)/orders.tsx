import { useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useOrders } from "@/hooks/use-orders";
import { useRouter } from "expo-router";

const statusColors: Record<string, string> = {
  pending: "#FFA500",
  preparing: "#3498db",
  ready: "#9b59b6",
  completed: "#27ae60",
  cancelled: "#e74c3c",
};

const statusLabels: Record<string, string> = {
  pending: "Pending",
  preparing: "Preparing",
  ready: "Ready for Pickup",
  completed: "Completed",
  cancelled: "Cancelled",
};

export default function OrdersScreen() {
  const router = useRouter();
  const { orders, loading, error, refresh } = useOrders();

  useEffect(() => {
    refresh();
  }, []);

  if (loading && orders.length === 0) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <ThemedText style={{ marginTop: 16 }}>Loading orders...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>
          My Orders
        </ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          {orders.length} order{orders.length !== 1 ? "s" : ""}
        </ThemedText>
      </ThemedView>

      {orders.length === 0 ? (
        <ThemedView style={styles.emptyContainer}>
          <Image
            source="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200"
            style={styles.emptyImage}
            contentFit="cover"
          />
          <ThemedText style={styles.emptyText}>No orders yet</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Start browsing our menu to place your first order
          </ThemedText>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => router.push("/menu")}>
            <ThemedText style={styles.browseButtonText}>Browse Menu</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.ordersContainer}
          showsVerticalScrollIndicator={false}>
          {orders.map((order) => (
            <TouchableOpacity
              key={order.id}
              style={styles.orderCard}
              onPress={() =>
                router.push({
                  pathname: "/order/[id]",
                  params: { id: order.id },
                })
              }
              activeOpacity={0.8}>
              <ThemedView style={styles.orderHeader}>
                <View>
                  <ThemedText style={styles.orderId}>
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </ThemedText>
                  <ThemedText style={styles.orderDate}>
                    {new Date(order.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </ThemedText>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: statusColors[order.status] + "20" },
                  ]}>
                  <ThemedText
                    style={[styles.statusText, { color: statusColors[order.status] }]}>
                    {statusLabels[order.status]}
                  </ThemedText>
                </View>
              </ThemedView>

              <View style={styles.orderDivider} />

              <ThemedView style={styles.orderItems}>
                {order.items.slice(0, 3).map((item, index) => (
                  <ThemedText key={index} style={styles.orderItem}>
                    {item.quantity}x {item.product?.name || "Item"}
                  </ThemedText>
                ))}
                {order.items.length > 3 && (
                  <ThemedText style={styles.moreItems}>
                    +{order.items.length - 3} more items
                  </ThemedText>
                )}
              </ThemedView>

              <View style={styles.orderFooter}>
                <ThemedText style={styles.totalLabel}>Total</ThemedText>
                <ThemedText type="subtitle" style={styles.totalAmount}>
                  ฿{order.total_amount.toFixed(2)}
                </ThemedText>
              </ThemedView>
            </TouchableOpacity>
          ))}
          {/* Bottom spacing */}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}
    </ThemedView>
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
    padding: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#666",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyImage: {
    width: 140,
    height: 140,
    borderRadius: 70,
    marginBottom: 24,
    opacity: 0.6,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 24,
  },
  browseButton: {
    backgroundColor: "#6F4E37",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  browseButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  ordersContainer: {
    padding: 16,
  },
  orderCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  orderId: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    color: "#666",
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  orderDivider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 12,
  },
  orderItems: {
    marginBottom: 12,
  },
  orderItem: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  moreItems: {
    fontSize: 14,
    color: "#6F4E37",
    fontWeight: "500",
    marginTop: 4,
  },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 14,
    color: "#666",
  },
  totalAmount: {
    fontSize: 20,
    color: "#6F4E37",
  },
});

