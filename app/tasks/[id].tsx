
import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Modal,
} from 'react-native';
import { router, useLocalSearchParams, Stack } from 'expo-router';
import { useTasks } from '../../context/TasksContext';

export default function TaskDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = Number(id);

  const { getTask, deleteTask } = useTasks();
  const task = getTask(taskId);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDelete = () => {
    deleteTask(taskId);
    setShowDeleteDialog(false);
    router.replace('/');
  };

  if (!Number.isFinite(taskId) || !task) {
    return (
      <View style={styles.container}>
        <Text style={styles.notFound}>Task not found</Text>
        <Text style={styles.description}>
          This task does not exist or has been deleted.
        </Text>
        <Pressable
          style={styles.backButton}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.buttonText}>Back to Tasks</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <View style={styles.card}>
        <Text style={styles.label}>TASK DETAILS</Text>
        <Text style={styles.title}>{task.title}</Text>

        <View style={styles.divider} />

        <Text style={styles.notesLabel}>Notes</Text>
        <Text style={styles.notes}>
          {task.notes || 'No additional notes provided.'}
        </Text>

        <Text style={styles.id}>Task ID: {task.id}</Text>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.deleteButton,
          pressed && styles.pressed,
        ]}
        onPress={() => setShowDeleteDialog(true)}
      >
        <Text style={styles.buttonText}>Delete Task</Text>
      </Pressable>

      <Modal
        visible={showDeleteDialog}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteDialog(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.dialog}>
            <Text style={styles.dialogTitle}>Delete task</Text>
            <Text style={styles.dialogMessage}>
              Are you sure you want to delete this task?
            </Text>

            <View style={styles.dialogActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.cancelButton,
                  pressed && styles.pressed,
                ]}
                onPress={() => setShowDeleteDialog(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.confirmButton,
                  pressed && styles.pressed,
                ]}
                onPress={handleDelete}
              >
                <Text style={styles.buttonText}>Delete</Text>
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
    padding: 22,
  },
  card: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 16,
    elevation: 2,
  },
  label: {
    color: '#5B5FEF',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#20243a',
    marginTop: 15,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 22,
  },
  notesLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  notes: {
    fontSize: 15,
    color: '#666',
    lineHeight: 23,
    marginTop: 10,
  },
  id: {
    fontSize: 12,
    color: '#999',
    marginTop: 25,
  },
  deleteButton: {
    minHeight: 52,
    backgroundColor: '#D93636',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.7,
  },
  notFound: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
    color: '#20243a',
  },
  description: {
    textAlign: 'center',
    color: '#777',
    marginTop: 10,
  },
  backButton: {
    minHeight: 50,
    backgroundColor: '#5B5FEF',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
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
});
