import { useCart } from "@/contexts/cart-context";
import supabase from "@/lib/supabase";
import { Order, OrderItem } from "@/types/database.types";
import { useEffect, useState } from "react";

interface OrderWithItems extends Order {
  items: (OrderItem & {
    product: any;
  })[];
}

interface UseOrdersResult {
  orders: OrderWithItems[];
  loading: boolean;
  error: string | null;
  createOrder: () => Promise<Order | null>;
  refresh: () => Promise<void>;
}

export function useOrders(): UseOrdersResult {
  const [orders, setOrders] = useState<OrderWithItems[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { items, clearCart, totalPrice } = useCart();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);

      const { data: ordersData, error: ordersError } = await supabase
        .from("orders")
        .select("*")
        .order("created_at", { ascending: false });

      if (ordersError) throw ordersError;

      // Fetch order items for each order
      const ordersWithItems: OrderWithItems[] = await Promise.all(
        (ordersData || []).map(async (order: any) => {
          const { data: itemsData } = await supabase
            .from("order_items")
            .select("*, product:products(*)")
            .eq("order_id", order.id);

          return {
            ...order,
            items: (itemsData || []) as any[],
          };
        }),
      );

      setOrders(ordersWithItems);
    } catch (err: any) {
      console.error("Error fetching orders:", err);
      setError(err.message || "Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const createOrder = async (): Promise<Order | null> => {
    try {
      if (items.length === 0) {
        setError("Cart is empty");
        return null;
      }

      setLoading(true);
      setError(null);

      // Create order
      const { data: orderData, error: orderError } = await supabase
        .from("orders")
        .insert([
          {
            status: "pending",
            total_amount: totalPrice(),
          },
        ])
        .select()
        .single();

      if (orderError) throw orderError;

      // Create order items
      const orderItems = items.map((item) => ({
        order_id: orderData.id,
        product_id: item.product.id,
        quantity: item.quantity,
        unit_price: item.product.price,
      }));

      const { error: itemsError } = await supabase
        .from("order_items")
        .insert(orderItems);

      if (itemsError) throw itemsError;

      clearCart();
      await fetchOrders();

      return orderData;
    } catch (err: any) {
      console.error("Error creating order:", err);
      setError(err.message || "Failed to create order");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    orders,
    loading,
    error,
    createOrder,
    refresh: fetchOrders,
  };
}

export default useOrders;
