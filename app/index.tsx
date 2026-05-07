import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {
    saveTasks();
  }, [tasks]);

  // SAVE TASKS
  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem('TASKS', JSON.stringify(tasks));
    } catch (error) {
      console.log(error);
    }
  };

  // LOAD TASKS
  const loadTasks = async () => {
    try {
      const data = await AsyncStorage.getItem('TASKS');

      if (data !== null) {
        setTasks(JSON.parse(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ADD TASK
  const addTask = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      title: task,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTask('');
  };

  // COMPLETE TASK
  const toggleComplete = (id) => {
    const updatedTasks = tasks.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          completed: !item.completed,
        };
      }

      return item;
    });

    setTasks(updatedTasks);
  };

  // DELETE TASK
  const deleteTask = (id) => {
    const filteredTasks = tasks.filter((item) => item.id !== id);
    setTasks(filteredTasks);
  };

  const completedTasks = tasks.filter((item) => item.completed);
  const pendingTasks = tasks.filter((item) => !item.completed);

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Task App</Text>
        <Text style={styles.subtitle}>
          Stay organized every day ✨
        </Text>
      </View>

      {/* INPUT */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Enter a task..."
          placeholderTextColor="#888"
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity style={styles.addBtn} onPress={addTask}>
          <Text style={styles.btnText}>+</Text>
        </TouchableOpacity>
      </View>

      {/* STATS */}
      <View style={styles.statsContainer}>
        <View style={styles.statsBox}>
          <Text style={styles.statsNumber}>{pendingTasks.length}</Text>
          <Text style={styles.statsText}>Pending</Text>
        </View>

        <View style={styles.statsBox}>
          <Text style={styles.statsNumber}>{completedTasks.length}</Text>
          <Text style={styles.statsText}>Done</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>

        {tasks.length === 0 ? (
          <Text style={styles.empty}>No tasks yet 🚀</Text>
        ) : (
          tasks.map((item) => (
            <View
              key={item.id}
              style={[
                styles.card,
                item.completed && styles.completedCard,
              ]}
            >

              <Text
                style={[
                  styles.task,
                  item.completed && styles.completedTask,
                ]}
              >
                {item.title}
              </Text>

              <View style={styles.row}>

                <TouchableOpacity
                  style={styles.completeBtn}
                  onPress={() => toggleComplete(item.id)}
                >
                  <Text style={styles.actionText}>
                    {item.completed ? 'UNDO' : 'DONE'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={() => deleteTask(item.id)}
                >
                  <Text style={styles.actionText}>DELETE</Text>
                </TouchableOpacity>

              </View>

            </View>
          ))
        )}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#101820',
    padding: 20,
    paddingTop: 50,
  },

  header: {
    marginBottom: 25,
  },

  title: {
    color: '#fff',
    fontSize: 34,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#9aa0a6',
    marginTop: 5,
    fontSize: 15,
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    backgroundColor: '#1b2735',
    padding: 15,
    borderRadius: 14,
    color: '#fff',
    fontSize: 16,
  },

  addBtn: {
    backgroundColor: '#00c896',
    width: 55,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    marginLeft: 10,
  },

  btnText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },

  statsBox: {
    backgroundColor: '#1b2735',
    width: '48%',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },

  statsNumber: {
    color: '#00c896',
    fontSize: 24,
    fontWeight: 'bold',
  },

  statsText: {
    color: '#aaa',
    marginTop: 5,
  },

  card: {
    backgroundColor: '#1b2735',
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },

  completedCard: {
    opacity: 0.7,
  },

  task: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 15,
    fontWeight: '600',
  },

  completedTask: {
    textDecorationLine: 'line-through',
    color: '#9aa0a6',
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  completeBtn: {
    backgroundColor: '#00c896',
    padding: 10,
    borderRadius: 10,
    width: '48%',
  },

  deleteBtn: {
    backgroundColor: '#ff5c5c',
    padding: 10,
    borderRadius: 10,
    width: '48%',
  },

  actionText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  empty: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
  },
});