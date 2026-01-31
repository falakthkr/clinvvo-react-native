import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { updateTask, deleteTask, changeStatus } from '../features/taskSlice';
import TaskItem from '../components/TaskItem';
import TaskModal from '../components/TaskModal';

const ProgressScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const tasks = useSelector((state) => state.tasks.todoItems.filter(t => t.status === 'PROGRESS'));

    const [modalVisible, setModalVisible] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);

    const handleSaveTask = (data) => {
        dispatch(updateTask({ id: taskToEdit.id, ...data }));
        setModalVisible(false);
        setTaskToEdit(null);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>In Progress</Text>
                    <Text style={styles.headerSubtitle}>{tasks.length} tasks ongoing</Text>
                </View>
            </View>

            <View style={styles.navBar}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('List')}
                >
                    <Text style={styles.navText}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Todo')}
                >
                    <Text style={styles.navText}>Todo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.navItem, styles.navItemActive]}
                    onPress={() => navigation.navigate('Progress')}
                >
                    <Text style={[styles.navText, styles.navTextActive]}>Progress</Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={tasks}
                renderItem={({ item }) => (
                    <TaskItem
                        item={item}
                        onEdit={(t) => { setTaskToEdit(t); setModalVisible(true); }}
                        onDelete={(id) => dispatch(deleteTask(id))}
                        onChangeStatus={(id, status) => dispatch(changeStatus({ id, status }))}
                        onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
                    />
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No tasks in progress.</Text>
                    </View>
                }
            />

            <TaskModal
                visible={modalVisible}
                onClose={() => { setModalVisible(false); setTaskToEdit(null); }}
                onSave={handleSaveTask}
                taskToEdit={taskToEdit}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F3F4F6' },
    header: { padding: 24, backgroundColor: '#FFF', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    headerTitle: { fontSize: 28, fontWeight: '800', color: '#111827' },
    headerSubtitle: { fontSize: 14, color: '#F59E0B', fontWeight: '600', marginTop: 2 },
    navBar: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingBottom: 8,
        paddingTop: 8,
        backgroundColor: '#FFF',
        gap: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    navItem: {
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
    },
    navItemActive: {
        backgroundColor: '#3B82F6',
    },
    navText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#4B5563',
    },
    navTextActive: {
        color: '#FFF',
    },
    listContent: { padding: 16 },
    emptyContainer: { marginTop: 64, alignItems: 'center' },
    emptyText: { color: '#9CA3AF', fontSize: 16 },
});

export default ProgressScreen;
