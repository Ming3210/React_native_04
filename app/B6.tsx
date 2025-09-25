import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

const initialTasks = [
  { id: '1', name: 'Task 1' },
  { id: '2', name: 'Task 2' },
  { id: '3', name: 'Task 3' },
];
export default function B6() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTaskName, setNewTaskName] = useState('');

  return (
    <View>
      <Text>B6</Text>
      <View style={styles.formContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Nhập tên công việc"
          value={newTaskName}
          onChangeText={setNewTaskName}
        />
        <Button
          title="Thêm"
          onPress={() => {
            setTasks([
              ...tasks,
              { id: Date.now().toString(), name: newTaskName },
            ]);
            setNewTaskName('');
          }}
        />
      </View>

      <View style={styles.taskLisk}>
        {tasks.map((task) => (
          <View key={task.id} style={styles.taskItem}>
            <Text style={styles.taskName}>{task.name}</Text>
            <Button
              title="Xóa"
              color={'red'}
              onPress={() => {
                setTasks(tasks.filter((t) => t.id !== task.id));
              }}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: {
    display: 'flex',
    flexDirection: 'row',
    margin: 20,
    gap: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#dadada',
    flex: 1,
    paddingHorizontal: 16,
  },
  taskLisk: {
    marginHorizontal: 20,
    gap: 16,
  },
  taskItem: {
    borderWidth: 1,
    borderColor: '#dadada',
    padding: 12,
    borderRadius: 8,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  taskName: {},
});
