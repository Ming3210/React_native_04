import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Form {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export default function B7() {
  const [form, setForm] = useState<Form>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errorForm, setErrorForm] = useState<Form>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const handleSubmit = (form: Form) => {
    let isValid = true;
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (form.fullName.trim() === '') {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        fullName: 'Ho va ten khong duoc de trong',
      }));
    }
    if (form.password.length < 6) {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        password: 'Mat khau phai co it nhat 6 ky tu',
      }));
    }
    if (form.email.trim() === '') {
      isValid = false;
      setErrorForm((prev) => ({ ...prev, email: 'Email khong duoc de trong' }));
    }
    if (!emailRegex.test(form.email)) {
      isValid = false;
      setErrorForm((prev) => ({ ...prev, email: 'Email khong hop le' }));
    }
    if (form.password !== form.confirmPassword) {
      isValid = false;
      setErrorForm((prev) => ({
        ...prev,
        confirmPassword: 'Mat khau khong khop',
      }));
    }
    if (isValid) {
      Alert.alert('Tao tai khoan thanh cong');
    } else {
    }
  };
  return (
    <SafeAreaView>
      <Text>B7</Text>
      <View>
        <View>
          <Text>Tao tai khoan</Text>
        </View>
        <View>
          {errorForm.fullName ? (
            <View className="p-0 m-0">
              <TextInput
                className="border-2 border-red-400 p-2"
                placeholder="Ho va ten"
                value={form.fullName}
                onChangeText={(text) => setForm({ ...form, fullName: text })}
              ></TextInput>
              <Text className="text-red-500 mb-4">{errorForm.fullName}</Text>
            </View>
          ) : (
            <TextInput
              className="border-2 border-gray-400 p-2 mb-4"
              placeholder="Ho va ten"
              value={form.fullName}
              onChangeText={(text) => setForm({ ...form, fullName: text })}
            ></TextInput>
          )}
          {errorForm.email ? (
            <View className="p-0 m-0">
              <TextInput
                className="border-2 border-red-400 p-2"
                placeholder="Email"
                value={form.email}
                onChangeText={(text) => setForm({ ...form, email: text })}
              ></TextInput>
              <Text className="text-red-500 mb-4">{errorForm.email}</Text>
            </View>
          ) : (
            <TextInput
              className="border-2 border-gray-400 p-2 mb-4"
              placeholder="Email"
              value={form.email}
              onChangeText={(text) => setForm({ ...form, email: text })}
            ></TextInput>
          )}
          {errorForm.password ? (
            <View className="p-0 m-0">
              <TextInput
                className="border-2 border-red-400 p-2"
                placeholder="Mat khau"
                value={form.password}
                onChangeText={(text) => setForm({ ...form, password: text })}
              ></TextInput>
              <Text className="text-red-500 mb-4">{errorForm.password}</Text>
            </View>
          ) : (
            <TextInput
              className="border-2 border-gray-400 p-2 mb-4"
              placeholder="Mat khau"
              value={form.password}
              onChangeText={(text) => setForm({ ...form, password: text })}
            ></TextInput>
          )}
          {errorForm.confirmPassword ? (
            <View className="p-0 m-0">
              <TextInput
                className="border-2 border-red-400 p-2"
                placeholder="Xac nhan mat khau"
                value={form.confirmPassword}
                onChangeText={(text) =>
                  setForm({ ...form, confirmPassword: text })
                }
              ></TextInput>
              <Text className="text-red-500 mb-4">
                {errorForm.confirmPassword}
              </Text>
            </View>
          ) : (
            <TextInput
              className="border-2 border-gray-400 p-2 mb-4"
              placeholder="Xac nhan mat khau"
              value={form.confirmPassword}
              onChangeText={(text) =>
                setForm({ ...form, confirmPassword: text })
              }
            ></TextInput>
          )}
        </View>
        <View>
          <Pressable
            onPress={() => handleSubmit(form)}
            className="bg-blue-500 p-4 rounded w-[120px] flex items-center justify-center mt-4"
          >
            <Text>Tao tai khoan</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
