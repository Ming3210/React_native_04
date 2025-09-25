import React from 'react';
import { Text, View } from 'react-native';
import ChildComponent from './ChildComponent';

export default function ParentComponent() {
  const username: string = 'NVA';
  return (
    <View>
      <Text>ParentComponent</Text>
      <ChildComponent username={username} />
    </View>
  );
}
