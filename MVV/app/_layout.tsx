import tw from "@/lib/tailwind";
import { Stack } from "expo-router";
import { SafeAreaView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RootLayout() {
  const { bottom, top } = useSafeAreaInsets()
  return (
    <SafeAreaView style={[tw  `flex-1`, {
      paddingTop: top,
      paddingBottom: bottom,
      backgroundColor: '#151515'
    }]}>

    <Stack initialRouteName="(splash)/splashscreen" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(splash)/splashscreen" />
      <Stack.Screen name="(tabs)/home" />
    </Stack>

    </SafeAreaView>
  );
}
