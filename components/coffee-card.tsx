import { ThemedText } from "@/components/themed-text";
import { useCart } from "@/contexts/cart-context";
import { Product } from "@/types/database.types";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface CoffeeCardProps {
  product: Product;
  onPress?: () => void;
  showAddButton?: boolean;
}

export function CoffeeCard({
  product,
  onPress,
  showAddButton = true,
}: CoffeeCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: any) => {
    e.stopPropagation();
    addItem(product, 1);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.imageContainer}>
        {product.image_url ? (
          <Image
            source={{ uri: product.image_url }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>☕</Text>
          </View>
        )}
        {!product.is_available && (
          <View style={styles.unavailableOverlay}>
            <Text style={styles.unavailableText}>Sold Out</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <ThemedText type="defaultSemiBold" style={styles.name}>
          {product.name}
        </ThemedText>

        {product.description && (
          <ThemedText
            type="default"
            style={styles.description}
            numberOfLines={2}
          >
            {product.description}
          </ThemedText>
        )}

        <View style={styles.footer}>
          <ThemedText type="subtitle" style={styles.price}>
            ฿{product.price.toFixed(2)}
          </ThemedText>

          {showAddButton && product.is_available && (
            <TouchableOpacity
              style={styles.addButton}
              onPress={handleAddToCart}
            >
              <Text style={styles.addButtonText}>+</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    width: 160,
  },
  imageContainer: {
    width: "100%",
    height: 140,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    backgroundColor: "#E8D5C4",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    fontSize: 48,
  },
  unavailableOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  unavailableText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  content: {
    padding: 12,
  },
  name: {
    fontSize: 16,
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    color: "#666",
    marginBottom: 8,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 18,
    color: "#6F4E37",
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
});

export default CoffeeCard;
