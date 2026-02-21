import { Stack } from "expo-router";
import { TripProvider } from './../context/TripContext';

export default function Layout() {
  return (
    <TripProvider>
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="destination" options={{ headerShown: false }} />
          <Stack.Screen name="story" options={{ headerShown: false }} /> */}
    </Stack>
    </TripProvider>
  );
}
