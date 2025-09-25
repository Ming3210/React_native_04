import UserInfoCard from '@/components/UserInfoCard';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function B1() {
  return (
    <SafeAreaView>
      <UserInfoCard
        name="Tran Van An"
        avatarUrl="https://i.pravatar.cc/150?u=1 "
        email="tran.an@example.com"
      />
    </SafeAreaView>
  );
}
