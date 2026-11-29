
import { Stack, router } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../context/TasksContext';

function BackButton() {
  return (
    <Pressable
      onPress={() => router.replace('/')}
      style={{ paddingHorizontal: 12, paddingVertical: 8 }}
    >
      <Text style={{ color: '#2563eb', fontSize: 16, fontWeight: '600' }}>
        ‹ Back
      </Text>
    </Pressable>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: '#ffffff' },
            headerTintColor: '#222222',
            headerTitleStyle: { fontWeight: '600' },
            contentStyle: { backgroundColor: '#f5f6fa' },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'My Tasks' }} />
          <Stack.Screen
            name="new-task"
            options={{
              title: 'New Task',
              headerLeft: () => <BackButton />,
            }}
          />
          <Stack.Screen
            name="tasks/[id]"
            options={{
              title: 'Task Details',
              headerLeft: () => <BackButton />,
            }}
          />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}
