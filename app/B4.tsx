import React, { useState } from 'react';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function B4() {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const handleLogin = (email: string, password: string) => {
    Alert.alert(
      'Thong tin dang nhap',
      `Email: ${email}\nPassword: ${password}`
    );
  };
  return (
    <SafeAreaView>
      <Text>B4</Text>
      <View>
        <View>
          <Text className="text-center text-2xl font-bold">Dang nhap</Text>
        </View>
        <View>
          <TextInput
            placeholder="Nhap email"
            className="border-2 border-red-500 m-4"
            value={email}
            onChangeText={setEmail}
          ></TextInput>
          <TextInput
            placeholder="Nhap mat khau"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
            className="border-2 border-red-500 mx-4"
          ></TextInput>
        </View>
        <View className="flex items-center">
          <Pressable
            onPress={() => handleLogin(email, password)}
            className="bg-blue-500 m-4 p-4 rounded text-center w-[100px]"
          >
            <Text>Dang nhap</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
