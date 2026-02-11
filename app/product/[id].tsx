import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useCart } from "@/contexts/cart-context";
import { useProducts } from "@/hooks/use-products";

export default function ProductDetailScreen() {
  const params = useLocalSearchParams();
  const { getProductById, loading: productsLoading } = useProducts();
  const { addItem } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (params.id) {
        const data = await getProductById(params.id as string);
        setProduct(data);
      }
      setLoading(false);
    };
    loadProduct();
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  if (loading || productsLoading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <ThemedText style={{ marginTop: 16 }}>Loading product...</ThemedText>
      </ThemedView>
    );
  }

  if (!product) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ThemedText>Product not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Product Image */}
      <View style={styles.imageContainer}>
        {product.image_url ? (
          <Image
            source={{ uri: product.image_url }}
            style={styles.image}
            contentFit="cover"
          />
        ) : (
          <View style={styles.placeholder}>
            <ThemedText style={styles.placeholderText}>☕</ThemedText>
          </View>
        )}
      </View>

      {/* Product Details */}
      <ThemedView style={styles.content}>
        {product.category && (
          <ThemedText style={styles.category}>
            {product.category.name}
          </ThemedText>
        )}

        <ThemedText type="title" style={styles.name}>
          {product.name}
        </ThemedText>

        <ThemedText type="subtitle" style={styles.price}>
          ฿{product.price.toFixed(2)}
        </ThemedText>

        {product.description && (
          <ThemedView style={styles.descriptionContainer}>
            <ThemedText type="defaultSemiBold" style={styles.descriptionTitle}>
              Description
            </ThemedText>
            <ThemedText style={styles.description}>
              {product.description}
            </ThemedText>
          </ThemedView>
        )}

        {!product.is_available && (
          <ThemedView style={styles.unavailableBadge}>
            <ThemedText style={styles.unavailableText}>
              Currently Sold Out
            </ThemedText>
          </ThemedView>
        )}

        {/* Quantity Selector */}
        {product.is_available && (
          <ThemedView style={styles.quantityContainer}>
            <ThemedText type="defaultSemiBold" style={styles.quantityLabel}>
              Quantity
            </ThemedText>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                activeOpacity={0.7}
              >
                <ThemedText style={styles.quantityButtonText}>-</ThemedText>
              </TouchableOpacity>

              <ThemedText style={styles.quantityValue}>{quantity}</ThemedText>

              <TouchableOpacity
                style={styles.quantityButton}
                onPress={() => setQuantity(quantity + 1)}
                activeOpacity={0.7}
              >
                <ThemedText style={styles.quantityButtonText}>+</ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>
        )}
      </ThemedView>

      {/* Bottom spacing for fixed button */}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

// Fixed bottom add to cart button
export function ProductDetailWithButton() {
  const params = useLocalSearchParams();
  const { getProductById, loading: productsLoading } = useProducts();
  const { addItem } = useCart();

  const [product, setProduct] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProduct = async () => {
      if (params.id) {
        const data = await getProductById(params.id as string);
        setProduct(data);
      }
      setLoading(false);
    };
    loadProduct();
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, quantity);
    }
  };

  if (loading || productsLoading) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#6F4E37" />
        <ThemedText style={{ marginTop: 16 }}>Loading product...</ThemedText>
      </ThemedView>
    );
  }

  if (!product) {
    return (
      <ThemedView style={styles.centerContainer}>
        <ThemedText>Product not found</ThemedText>
      </ThemedView>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        {/* Product Image */}
        <View style={styles.imageContainer}>
          {product.image_url ? (
            <Image
              source={{ uri: product.image_url }}
              style={styles.image}
              contentFit="cover"
            />
          ) : (
            <View style={styles.placeholder}>
              <ThemedText style={styles.placeholderText}>☕</ThemedText>
            </View>
          )}
        </View>

        {/* Product Details */}
        <ThemedView style={styles.content}>
          {product.category && (
            <ThemedText style={styles.category}>
              {product.category.name}
            </ThemedText>
          )}

          <ThemedText type="title" style={styles.name}>
            {product.name}
          </ThemedText>

          <ThemedText type="subtitle" style={styles.price}>
            ฿{product.price.toFixed(2)}
          </ThemedText>

          {product.description && (
            <ThemedView style={styles.descriptionContainer}>
              <ThemedText
                type="defaultSemiBold"
                style={styles.descriptionTitle}
              >
                Description
              </ThemedText>
              <ThemedText style={styles.description}>
                {product.description}
              </ThemedText>
            </ThemedView>
          )}

          {!product.is_available && (
            <ThemedView style={styles.unavailableBadge}>
              <ThemedText style={styles.unavailableText}>
                Currently Sold Out
              </ThemedText>
            </ThemedView>
          )}

          {/* Quantity Selector */}
          {product.is_available && (
            <ThemedView style={styles.quantityContainer}>
              <ThemedText type="defaultSemiBold" style={styles.quantityLabel}>
                Quantity
              </ThemedText>
              <View style={styles.quantitySelector}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                  activeOpacity={0.7}
                >
                  <ThemedText style={styles.quantityButtonText}>-</ThemedText>
                </TouchableOpacity>

                <ThemedText style={styles.quantityValue}>{quantity}</ThemedText>

                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={() => setQuantity(quantity + 1)}
                  activeOpacity={0.7}
                >
                  <ThemedText style={styles.quantityButtonText}>+</ThemedText>
                </TouchableOpacity>
              </View>
            </ThemedView>
          )}
        </ThemedView>

        {/* Bottom spacing */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Add to Cart Button */}
      {product.is_available && (
        <View style={styles.footer}>
          <View style={styles.footerContent}>
            <ThemedText style={styles.footerTotalLabel}>
              Total: ฿{(product.price * quantity).toFixed(2)}
            </ThemedText>
            <TouchableOpacity
              style={styles.addToCartButton}
              onPress={handleAddToCart}
              activeOpacity={0.8}
            >
              <ThemedText style={styles.addToCartButtonText}>
                Add to Cart - {quantity} item{quantity !== 1 ? "s" : ""}
              </ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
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
  imageContainer: {
    width: "100%",
    height: 300,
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
    fontSize: 80,
  },
  content: {
    padding: 20,
  },
  category: {
    fontSize: 14,
    color: "#6F4E37",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 8,
  },
  name: {
    fontSize: 28,
    marginBottom: 8,
  },
  price: {
    fontSize: 24,
    color: "#6F4E37",
    marginBottom: 16,
  },
  descriptionContainer: {
    marginTop: 8,
  },
  descriptionTitle: {
    fontSize: 16,
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: "#555",
  },
  unavailableBadge: {
    backgroundColor: "#ffebee",
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
  },
  unavailableText: {
    color: "#c62828",
    fontWeight: "600",
  },
  quantityContainer: {
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  quantityLabel: {
    fontSize: 16,
    marginBottom: 12,
  },
  quantitySelector: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 24,
  },
  quantityButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#6F4E37",
    justifyContent: "center",
    alignItems: "center",
  },
  quantityButtonText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
  quantityValue: {
    fontSize: 24,
    fontWeight: "600",
    minWidth: 60,
    textAlign: "center",
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    padding: 16,
    paddingBottom: 32,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  footerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerTotalLabel: {
    fontSize: 16,
    color: "#666",
  },
  addToCartButton: {
    backgroundColor: "#6F4E37",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    flex: 1,
    marginLeft: 16,
    alignItems: "center",
  },
  addToCartButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
