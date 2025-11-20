import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { setAuthClient } from '@acme/auth';
import { mobileClient } from '@acme/auth/src/mobileClient';

setAuthClient(mobileClient);

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="text-xl">React Accelerator AI (Mobile)</Text>
      <StatusBar style="auto" />
    </View>
  );
}
