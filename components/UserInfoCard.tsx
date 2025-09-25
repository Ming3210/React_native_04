import React from 'react';
import { Image, Text, View } from 'react-native';

type UserInfoCardProps = {
  name: string;
  avatarUrl: string;
  email: string;
};

export default function UserInfoCard({
  name,
  avatarUrl,
  email,
}: UserInfoCardProps) {
  return (
    <View className="flex flex-row gap-4 items-center">
      <View>
        <Image
          source={{ uri: avatarUrl }}
          className="rounded-full w-12 h-12"
        ></Image>
      </View>
      <View>
        <Text className="font-bold">{name}</Text>
        <Text className="text-gray-500 text-xs">{email}</Text>
      </View>
    </View>
  );
}
