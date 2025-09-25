import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';

export default function B9() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    phone: '',
    address: '',
  });

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      Alert.alert('Hoàn tất', JSON.stringify(formData, null, 2));
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <View className="flex-1 bg-white p-4">
      {/* Tiêu đề */}
      <Text className="text-xl font-bold mb-4">Bước {step} / 3</Text>

      {/* Nội dung form theo step */}
      {step === 1 && (
        <View className="gap-4">
          <TextInput
            className="border border-gray-300 rounded p-2"
            placeholder="Tên"
            value={formData.name}
            onChangeText={(text) => handleChange('name', text)}
          />
          <TextInput
            className="border border-gray-300 rounded p-2"
            placeholder="Tuổi"
            keyboardType="numeric"
            value={formData.age}
            onChangeText={(text) => handleChange('age', text)}
          />
        </View>
      )}

      {step === 2 && (
        <View className="gap-4">
          <TextInput
            className="border border-gray-300 rounded p-2"
            placeholder="Số điện thoại"
            keyboardType="phone-pad"
            value={formData.phone}
            onChangeText={(text) => handleChange('phone', text)}
          />
          <TextInput
            className="border border-gray-300 rounded p-2"
            placeholder="Địa chỉ"
            value={formData.address}
            onChangeText={(text) => handleChange('address', text)}
          />
        </View>
      )}

      {step === 3 && (
        <View className="gap-2">
          <Text className="text-base">Tên: {formData.name}</Text>
          <Text className="text-base">Tuổi: {formData.age}</Text>
          <Text className="text-base">SĐT: {formData.phone}</Text>
          <Text className="text-base">Địa chỉ: {formData.address}</Text>
        </View>
      )}

      {/* Nút điều hướng */}
      <View className="flex-row justify-between mt-6">
        {step > 1 ? (
          <Pressable
            className="bg-gray-400 px-4 py-2 rounded"
            onPress={handleBack}
          >
            <Text className="text-white">Quay lại</Text>
          </Pressable>
        ) : (
          <View /> // placeholder giữ chỗ
        )}

        <Pressable
          className="bg-blue-500 px-4 py-2 rounded"
          onPress={handleNext}
        >
          <Text className="text-white">
            {step === 3 ? 'Hoàn tất' : 'Tiếp theo'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
