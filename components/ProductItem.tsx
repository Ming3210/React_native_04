import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface ProductItemProps {
  name: string;
  price: number;
  handleAddToCart?: () => void;
}

export default function ProductItem({
  name,
  price,
  handleAddToCart,
}: ProductItemProps) {
  return (
    <View className="flex flex-row items-center justify-between border-2 border-gray-300 m-2 p-2 rounded">
      <View>
        <Text>{name}</Text>
        <Text>{price}</Text>
      </View>
      <View>
        <Pressable
          onPress={handleAddToCart}
          className="bg-blue-500 p-2 rounded items-center m-2 w-[120px] "
        >
          <Text>Them vao gio</Text>
        </Pressable>
      </View>
    </View>
  );
}
