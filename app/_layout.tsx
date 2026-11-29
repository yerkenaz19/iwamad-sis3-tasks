
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../context/TasksContext';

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
            headerBackTitle: 'Back',
          }}
        >
          <Stack.Screen
            name="index"
            options={{ title: 'My Tasks' }}
          />

          <Stack.Screen
            name="new-task"
            options={{
              title: 'New Task',
              headerBackVisible: true,
            }}
          />

          <Stack.Screen
            name="tasks/[id]"
            options={{
              title: 'Task Details',
              headerBackVisible: true,
            }}
          />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}
