import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import B1 from './B1';
import B10 from './B10';
import B2 from './B2';
import B3 from './B3';
import B4 from './B4';
import B5 from './B5';
import B6 from './B6';
import B7 from './B7';
import B8 from './B8';
import B9 from './B9'; // 👈 import B9

export default function RootLayout() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'b9'>('home');

  if (currentScreen === 'b9') {
    return (
      <SafeAreaView className="flex-1 bg-white">
        {/* Header */}
        <View className="p-4 border-b border-gray-300 flex-row items-center justify-between">
          <Text className="text-lg font-bold">Bài 9</Text>
          <Pressable
            className="bg-gray-200 px-3 py-1 rounded"
            onPress={() => setCurrentScreen('home')}
          >
            <Text className="text-gray-800">← Quay lại</Text>
          </Pressable>
        </View>

        {/* Nội dung B9 */}
        <ScrollView className="flex-1 p-4">
          <B9 />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-4 border-b-2 border-gray-300">
        <Text className="text-lg font-bold mb-2">Nhóm B1 → B8</Text>
        <B1 />
        <B2 />
        <B3 />
        <B4 />
        <B5 />
        <B6 />
        <B7 />
        <B8 />
        <B10></B10>
      </View>

      <View className="p-4">
        <Pressable
          className="bg-blue-500 p-3 rounded items-center"
          onPress={() => setCurrentScreen('b9')}
        >
          <Text className="text-white font-bold">Đi tới Bài 9</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
