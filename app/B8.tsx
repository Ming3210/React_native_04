import ProductItem from '@/components/ProductItem';
import React, { useState } from 'react';
import { Text, View } from 'react-native';

interface CartItem {
  id: string | number;
  name: string;
  price: number;
}

export default function B8() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  return (
    <View>
      <Text>B8</Text>
      <View>
        <View>
          <Text>So mat hang trong gio :{cartItems.length}</Text>
        </View>
        <View>
          <ProductItem
            name="Product 1"
            price={100}
            handleAddToCart={() =>
              setCartItems((prev) => [
                ...prev,
                { id: Date.now(), name: 'Product 1', price: 100 },
              ])
            }
          />
          <ProductItem
            name="Product 2"
            price={200}
            handleAddToCart={() =>
              setCartItems((prev) => [
                ...prev,
                { id: Date.now(), name: 'Product 2', price: 200 },
              ])
            }
          />
          <ProductItem
            name="Product 3"
            price={300}
            handleAddToCart={() =>
              setCartItems((prev) => [
                ...prev,
                { id: Date.now(), name: 'Product 3', price: 300 },
              ])
            }
          />
        </View>
      </View>
    </View>
  );
}
