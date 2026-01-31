import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { deleteTask, changeStatus } from '../features/taskSlice';
import { ArrowLeft, Trash2, Calendar, Tag } from 'lucide-react-native';

const TaskDetailScreen = ({ route, navigation }) => {
    const { taskId } = route.params;
    const dispatch = useDispatch();
    const task = useSelector((state) => state.tasks.todoItems.find(t => t.id === taskId));

    if (!task) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.center}>
                    <Text>Task not found</Text>
                    <TouchableOpacity onPress={() => navigation.goBack()}>
                        <Text style={styles.backLink}>Go Back</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            "Delete Task",
            "Are you sure you want to delete this task?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: () => {
                        dispatch(deleteTask(taskId));
                        navigation.goBack();
                    }
                }
            ]
        );
    };

    const handleStatusChange = (newStatus) => {
        dispatch(changeStatus({ id: taskId, status: newStatus }));
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <ArrowLeft size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Details</Text>
                <TouchableOpacity onPress={handleDelete} style={styles.deleteButton}>
                    <Trash2 size={24} color="#EF4444" />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.statusSection}>
                    <View style={[styles.statusBadge, task.status === 'PROGRESS' && styles.progressBadge, task.status === 'TODO' && styles.todoBadge]}>
                        <Tag size={14} color="#FFF" />
                        <Text style={styles.statusText}>{task.status}</Text>
                    </View>
                    <View style={styles.dateInfo}>
                        <Calendar size={14} color="#6B7280" />
                        <Text style={styles.dateText}>{formatDate(task.createdAt)}</Text>
                    </View>
                </View>

                <Text style={styles.title}>{task.title}</Text>
                <Text style={styles.description}>{task.description || "No description provided."}</Text>

                <View style={styles.moveSection}>
                    <Text style={styles.sectionTitle}>Change Status</Text>
                    <View style={styles.buttonRow}>
                        {['LIST', 'TODO', 'PROGRESS'].map((s) => (
                            <TouchableOpacity
                                key={s}
                                style={[styles.optionButton, task.status === s && styles.activeOption]}
                                onPress={() => handleStatusChange(s)}
                            >
                                <Text style={[styles.optionText, task.status === s && styles.activeOptionText]}>
                                    {s.toLowerCase()}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FFFFFF' },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    backLink: { color: '#3B82F6', marginTop: 10, fontWeight: '600' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    backButton: { padding: 8 },
    deleteButton: { padding: 8 },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
    content: { padding: 24 },
    statusSection: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#6B7280',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    progressBadge: { backgroundColor: '#F59E0B' },
    todoBadge: { backgroundColor: '#3B82F6' },
    statusText: { color: '#FFF', fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
    dateInfo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    dateText: { color: '#6B7280', fontSize: 13 },
    title: { fontSize: 26, fontWeight: '800', color: '#111827', marginBottom: 16 },
    description: { fontSize: 16, color: '#4B5563', lineHeight: 24, marginBottom: 40 },
    moveSection: { marginTop: 20 },
    sectionTitle: { fontSize: 14, fontWeight: '600', color: '#9CA3AF', marginBottom: 16, textTransform: 'uppercase' },
    buttonRow: { flexDirection: 'row', gap: 10 },
    optionButton: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    activeOption: { backgroundColor: '#DBEAFE', borderColor: '#3B82F6' },
    optionText: { color: '#6B7280', fontSize: 14, fontWeight: '600' },
    activeOptionText: { color: '#3B82F6' },
});

export default TaskDetailScreen;
