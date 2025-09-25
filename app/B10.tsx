import { Picker } from '@react-native-picker/picker';
import React, { useState } from 'react';
import { FlatList, Switch, Text, TextInput, View } from 'react-native';

// Định nghĩa type cho sản phẩm
interface Product {
  id: string;
  name: string;
  category: string;
  inStock: boolean;
}

// Danh sách sản phẩm gốc
const products: Product[] = [
  { id: '1', name: 'iPhone 15 Pro', category: 'Điện tử', inStock: true },
  { id: '2', name: 'Áo thun nam', category: 'Thời trang', inStock: true },
  {
    id: '3',
    name: 'Nồi chiên không dầu',
    category: 'Gia dụng',
    inStock: false,
  },
  { id: '4', name: 'MacBook Air M3', category: 'Điện tử', inStock: true },
  { id: '5', name: 'Quần Jeans nữ', category: 'Thời trang', inStock: true },
];

export default function ProductFilterScreen() {
  const [searchText, setSearchText] = useState<string>('');
  const [isStockOnly, setIsStockOnly] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  // Derived data: danh sách sau khi lọc
  const filteredProducts: Product[] = products.filter((p) => {
    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchText.toLowerCase());

    const matchesStock = !isStockOnly || p.inStock;

    const matchesCategory =
      selectedCategory === '' || p.category === selectedCategory;

    return matchesSearch && matchesStock && matchesCategory;
  });

  return (
    <View className="flex-1 bg-white p-4">
      {/* Ô tìm kiếm */}
      <TextInput
        className="border border-gray-300 rounded p-2 mb-4"
        placeholder="Tìm kiếm theo tên sản phẩm..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Switch lọc hàng còn trong kho */}
      <View className="flex-row items-center justify-between mb-4">
        <Text>Chỉ hiển thị hàng còn trong kho</Text>
        <Switch value={isStockOnly} onValueChange={setIsStockOnly} />
      </View>

      {/* Picker lọc theo danh mục */}
      <View className="border border-gray-300 rounded mb-4">
        <Picker
          selectedValue={selectedCategory}
          onValueChange={(itemValue: string) => setSelectedCategory(itemValue)}
        >
          <Picker.Item label="Tất cả" value="" />
          <Picker.Item label="Điện tử" value="Điện tử" />
          <Picker.Item label="Thời trang" value="Thời trang" />
          <Picker.Item label="Gia dụng" value="Gia dụng" />
        </Picker>
      </View>

      {/* Danh sách sản phẩm */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="border border-gray-200 rounded p-3 mb-3 shadow-sm">
            <Text className="font-bold">{item.name}</Text>
            <Text className="text-gray-600">{item.category}</Text>
            <Text className={item.inStock ? 'text-green-600' : 'text-red-600'}>
              {item.inStock ? 'Còn hàng' : 'Hết hàng'}
            </Text>
          </View>
        )}
      />
    </View>
  );
}
