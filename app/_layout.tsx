
import { Stack, router } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../context/TasksContext';

function BackButton() {
  return (
    <Pressable
      onPress={() => router.replace('/')}
      hitSlop={12}
      style={{ paddingHorizontal: 12, paddingVertical: 8 }}
    >
      <Text style={{ color: '#222222', fontSize: 28, fontWeight: '300' }}>
        ‹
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
          <Stack.Screen
  name="index"
  options={{
    title: 'My Tasks',
    headerBackVisible: false,
    headerLeft: () => null,
  }}
/>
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
