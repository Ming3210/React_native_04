import React from 'react';
import { Text, View } from 'react-native';
import GrandChildComponent from './GrandChildComponent';
interface PropsType {
  username: string;
  age?: number;
}

export default function ChildComponent({ username, age = 18 }: PropsType) {
  console.log('Props', { username, age });
  return (
    <View>
      <Text>ChildComponent</Text>
      <Text>Username: {username}</Text>
      <Text>Age: {age}</Text>
      <GrandChildComponent
        username={username}
        age={age}
        email="nva@example.com"
      />
    </View>
  );
}
