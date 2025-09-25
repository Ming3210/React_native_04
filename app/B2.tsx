import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function B2() {
  const [num, setNum] = useState<number>(0);
  return (
    <SafeAreaView>
      <View>
        <Text>B2</Text>
        <Text className="font-[900] text-[75px]">{num}</Text>
        <View className="flex flex-row">
          <Text
            className="font-[900] text-[55px] bg-blue-600 w-[75px] h-[75px] flex items-center text-center justify-center rounded-full"
            onPress={() => setNum(num + 1)}
          >
            +
          </Text>
          <Text
            className="font-[900] text-[55px] bg-blue-600 w-[75px] h-[75px] flex items-center text-center rounded-full justify-center"
            onPress={() => setNum(num - 1)}
          >
            -
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
