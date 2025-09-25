import React from 'react';
import { Text, View } from 'react-native';

interface PropsType {
  username?: string;
  age?: number;
  email?: string;
}

export default function GrandChildComponent({
  username,
  age,
  email,
}: PropsType) {
  return (
    <View>
      <Text>GrandChildComponent</Text>
      <Text>Username: {username}</Text>
      <Text>Age: {age}</Text>
      <Text>Email: {email}</Text>
    </View>
  );
}
