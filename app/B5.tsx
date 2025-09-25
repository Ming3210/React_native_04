import React, { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function B5() {
  const exchangeRate = 26380;
  const [amountVND, setAmountVND] = useState<number>(0);
  const [amountUSD, setAmountUSD] = useState<number>(0);
  const handleVNDChange = (amount: number) => {
    setAmountVND(amount);
    setAmountUSD(amount / exchangeRate);
  };
  const handleUSDChange = (amount: number) => {
    setAmountUSD(amount);
    setAmountVND(amount * exchangeRate);
  };

  return (
    <SafeAreaView>
      <Text>B5</Text>
      <View>
        <Text>Chuyen doi tien te</Text>
      </View>
      <View>
        <Text>So tien (VND)</Text>
        <TextInput
          className="border-2 border-gray-400 p-2 mb-4"
          placeholder="Nhap so tien"
          keyboardType="numeric"
          value={amountVND.toString()}
          onChangeText={(text) => handleVNDChange(Number(text))}
        ></TextInput>
      </View>

      <View>
        <Text>So tien (USD)</Text>
        <TextInput
          className="border-2 border-gray-400 p-2"
          placeholder="Nhap so tien"
          keyboardType="numeric"
          value={amountUSD.toString()}
          onChangeText={(text) => handleUSDChange(Number(text))}
        ></TextInput>
      </View>
    </SafeAreaView>
  );
}
