
import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  Modal,
} from 'react-native';
import { router } from 'expo-router';
import Animated, {
  FadeInDown,
  FadeOut,
  Layout,
} from 'react-native-reanimated';
import { useTasks } from '../context/TasksContext';

type SelectedTask = {
  id: number;
  title: string;
};

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();
  const [selectedTask, setSelectedTask] =
    useState<SelectedTask | null>(null);

  const handleLongPress = (id: number, title: string) => {
    setSelectedTask({ id, title });
  };

  const handleDelete = () => {
    if (selectedTask) {
      deleteTask(selectedTask.id);
      setSelectedTask(null);
    }
  };

  const renderTask = ({
    item,
    index,
  }: {
    item: { id: number; title: string; notes: string };
    index: number;
  }) => (
    <Animated.View
      entering={FadeInDown.delay(index * 100).duration(350)}
      exiting={FadeOut.duration(200)}
      layout={Layout.springify()}
    >
      <Pressable
        style={({ pressed }) => [
          styles.taskCard,
          pressed && styles.pressed,
        ]}
        onPress={() => router.push(`/tasks/${item.id}`)}
        onLongPress={() => handleLongPress(item.id, item.title)}
        delayLongPress={500}
        accessibilityRole="button"
        accessibilityLabel={`Open task ${item.title}`}
      >
        <View style={styles.taskInfo}>
          <Text style={styles.taskTitle}>{item.title}</Text>
          <Text style={styles.taskNotes}>
            {item.notes || 'No additional notes'}
          </Text>
        </View>

        <Text style={styles.arrow}>›</Text>
      </Pressable>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>

      <Text style={styles.subtitle}>
        {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} to complete
      </Text>

      <Text style={styles.hint}>
        Hint: Long press a task to delete it.
      </Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderTask}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>✓</Text>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.empty}>
              No tasks yet. Add your first task!
            </Text>
          </View>
        }
      />

      <Pressable
        style={({ pressed }) => [
          styles.addButton,
          pressed && styles.pressedButton,
        ]}
        onPress={() => router.push('/new-task')}
        accessibilityRole="button"
        accessibilityLabel="Add new task"
      >
        <Text style={styles.addButtonText}>+ Add New Task</Text>
      </Pressable>

      <Modal
        visible={selectedTask !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedTask(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Delete task</Text>

            <Text style={styles.dialogMessage}>
              Are you sure you want to delete
              {' "'}
              {selectedTask?.title}
              {'"'}?
            </Text>

            <View style={styles.dialogActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.dialogPressed,
                ]}
                onPress={() => setSelectedTask(null)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.confirmButton,
                  pressed && styles.dialogPressed,
                ]}
                onPress={handleDelete}
              >
                <Text style={styles.confirmText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#20243a',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
  hint: {
    fontSize: 12,
    color: '#777',
    marginTop: 15,
    marginBottom: 12,
  },
  list: {
    flexGrow: 1,
    paddingBottom: 10,
  },
  taskCard: {
    minHeight: 75,
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#20243a',
  },
  taskNotes: {
    fontSize: 13,
    color: '#888',
    marginTop: 5,
  },
  arrow: {
    fontSize: 28,
    color: '#777',
    marginLeft: 10,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 70,
  },
  emptyIcon: {
    fontSize: 45,
    color: '#5B5FEF',
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20243a',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 8,
  },
  addButton: {
    minHeight: 52,
    backgroundColor: '#5B5FEF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  pressedButton: {
    opacity: 0.8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  dialog: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 8,
  },
  dialogTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20243a',
  },
  dialogMessage: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginTop: 12,
  },
  dialogActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 24,
    gap: 12,
  },
  cancelButton: {
    minHeight: 44,
    minWidth: 80,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  cancelText: {
    color: '#666',
    fontSize: 15,
    fontWeight: '600',
  },
  confirmButton: {
    minHeight: 44,
    minWidth: 90,
    backgroundColor: '#D93636',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  confirmText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  dialogPressed: {
    opacity: 0.7,
  },
});
