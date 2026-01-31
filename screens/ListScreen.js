import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, updateTask, deleteTask, changeStatus } from '../features/taskSlice';
import TaskItem from '../components/TaskItem';
import TaskModal from '../components/TaskModal';
import { Plus, Filter } from 'lucide-react-native';

const ListScreen = ({ navigation }) => {
    const dispatch = useDispatch();
    const allTasks = useSelector((state) => state.tasks.todoItems);

    const [modalVisible, setModalVisible] = useState(false);
    const [taskToEdit, setTaskToEdit] = useState(null);
    const [filter, setFilter] = useState('ALL');
    const [showFilterOptions, setShowFilterOptions] = useState(false);

    const filteredTasks = allTasks.filter(task => {
        if (filter === 'ALL') return task.status === 'LIST';
        if (filter === 'TODO') return task.status === 'TODO';
        if (filter === 'PROGRESS') return task.status === 'PROGRESS';
        return true;
    });

    const handleSaveTask = (data) => {
        if (taskToEdit) {
            dispatch(updateTask({ id: taskToEdit.id, ...data }));
        } else {
            dispatch(addTask(data));
        }
        setModalVisible(false);
        setTaskToEdit(null);
    };

    const handleEdit = (task) => {
        setTaskToEdit(task);
        setModalVisible(true);
    };

    const handleDelete = (id) => {
        dispatch(deleteTask(id));
    };

    const handleChangeStatus = (id, status) => {
        dispatch(changeStatus({ id, status }));
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Task List</Text>
                    <Text style={styles.headerSubtitle}>Manage your new ideas</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.filterButton}
                        onPress={() => setShowFilterOptions(!showFilterOptions)}
                    >
                        <Filter size={20} color={filter === 'ALL' ? '#6B7280' : '#3B82F6'} />
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.navBar}>
                <TouchableOpacity
                    style={[styles.navItem, styles.navItemActive]}
                    onPress={() => navigation.navigate('List')}
                >
                    <Text style={[styles.navText, styles.navTextActive]}>All</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Todo')}
                >
                    <Text style={styles.navText}>Todo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Progress')}
                >
                    <Text style={styles.navText}>Progress</Text>
                </TouchableOpacity>
            </View>

            {showFilterOptions && (
                <View style={styles.filterContainer}>
                    {['ALL', 'TODO', 'PROGRESS'].map((f) => (
                        <TouchableOpacity
                            key={f}
                            style={[styles.filterOption, filter === f && styles.filterOptionActive]}
                            onPress={() => { setFilter(f); setShowFilterOptions(false); }}
                        >
                            <Text style={[styles.filterOptionText, filter === f && styles.filterOptionTextActive]}>
                                {f}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            <FlatList
                data={filteredTasks}
                renderItem={({ item }) => (
                    <TaskItem
                        item={item}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onChangeStatus={handleChangeStatus}
                        onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
                    />
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>No tasks found for this category.</Text>
                    </View>
                }
            />

            <TouchableOpacity
                style={styles.addButton}
                onPress={() => { setTaskToEdit(null); setModalVisible(true); }}
            >
                <Plus size={24} color="#FFF" />
                <Text style={styles.addButtonText}>Add Task</Text>
            </TouchableOpacity>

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
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#FFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#111827',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 2,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    navBar: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingBottom: 8,
        backgroundColor: '#FFF',
        gap: 12,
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
    filterButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    filterContainer: {
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#FFF',
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    filterOption: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#F3F4F6',
    },
    filterOptionActive: {
        backgroundColor: '#3B82F6',
    },
    filterOptionText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4B5563',
    },
    filterOptionTextActive: {
        color: '#FFF',
    },
    listContent: {
        padding: 16,
        paddingBottom: 100,
    },
    emptyContainer: {
        marginTop: 64,
        alignItems: 'center',
    },
    emptyText: {
        color: '#9CA3AF',
        fontSize: 16,
    },
    addButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,

        backgroundColor: '#3B82F6',
        paddingHorizontal: 20,
        paddingVertical: 14,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: '#3B82F6',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 8,
        zIndex: 10,
    },

    addButtonText: {
        color: '#FFF',
        fontWeight: '700',
        fontSize: 16,
        marginLeft: 8,
    },
});

export default ListScreen;
