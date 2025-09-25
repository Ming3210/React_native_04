import { Lightbulb, LightbulbOff } from 'lucide-react-native';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function B3() {
  const [isBulbOn, setIsBulbOn] = useState(false);
  return (
    <SafeAreaView>
      <View>
        <Text>B3</Text>
      </View>
      <View>
        <View>
          {isBulbOn ? (
            <LightbulbOff color="gray" />
          ) : (
            <Lightbulb color="yellow" />
          )}
        </View>
        <View>
          <Pressable onPress={() => setIsBulbOn(!isBulbOn)}>
            {isBulbOn ? <Text>Bat den</Text> : <Text>Tat den</Text>}
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
