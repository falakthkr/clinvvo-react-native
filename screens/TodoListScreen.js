import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    SafeAreaView,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Alert
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { addTodoItem, removeTodoItem, toggleTodoItem } from "../features/taskSlice";
import { useNavigation } from "@react-navigation/native";

const TodoListScreen = () => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const todoItems = useSelector((state) => state.tasks.todoItems);

    const [todoItemName, setTodoItemName] = useState("");
    const [todoItemDesc, setTodoItemDesc] = useState("");

    const handleAddTodoItem = () => {
        if (todoItemName.trim() === "") {
            Alert.alert("Error", "Please enter a task name");
            return;
        }
        dispatch(addTodoItem({ text: todoItemName, description: todoItemDesc }));
        setTodoItemName("");
        setTodoItemDesc("");
    };

    const renderTodoItem = ({ item }) => (
        <View style={styles.todoCard}>
            <TouchableOpacity
                style={styles.todoInfo}
                onPress={() => dispatch(toggleTodoItem(item.id))}
            >
                <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
                    {item.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <View>
                    <Text style={[styles.todoText, item.completed && styles.todoTextCompleted]}>
                        {item.text}
                    </Text>
                    {item.description ? (
                        <Text style={styles.todoDesc}>{item.description}</Text>
                    ) : null}
                </View>
            </TouchableOpacity>
            <TouchableOpacity
                onPress={() => dispatch(removeTodoItem(item.id))}
                style={styles.deleteButton}
            >
                <Text style={styles.deleteButtonText}>✕</Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.inner}
            >
                <View style={styles.header}>
                    <Text style={styles.title}>My Tasks</Text>
                    <Text style={styles.subtitle}>{todoItems.length} tasks remaining</Text>
                </View>

                <FlatList
                    data={todoItems}
                    renderItem={renderTodoItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No tasks yet. Add one below!</Text>
                        </View>
                    }
                />

                <View style={styles.inputContainer}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            value={todoItemName}
                            onChangeText={setTodoItemName}
                            placeholder="What needs to be done?"
                            placeholderTextColor="#999"
                        />
                        <TextInput
                            style={[styles.input, styles.descInput]}
                            value={todoItemDesc}
                            onChangeText={setTodoItemDesc}
                            placeholder="Add a description (optional)"
                            placeholderTextColor="#999"
                        />
                    </View>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={handleAddTodoItem}
                    >
                        <Text style={styles.addButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8F9FA',
    },
    inner: {
        flex: 1,
    },
    header: {
        padding: 24,
        paddingTop: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1A1A1A',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
        marginTop: 4,
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    todoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    todoInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#007AFF',
        marginRight: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkboxChecked: {
        backgroundColor: '#007AFF',
    },
    checkmark: {
        color: '#FFF',
        fontSize: 14,
        fontWeight: 'bold',
    },
    todoText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    todoTextCompleted: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    todoDesc: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    deleteButton: {
        padding: 8,
    },
    deleteButtonText: {
        color: '#FF3B30',
        fontSize: 18,
        fontWeight: '600',
    },
    emptyContainer: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
    inputContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#FFF',
        padding: 16,
        paddingBottom: Platform.OS === 'ios' ? 40 : 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#EEE',
    },
    inputWrapper: {
        flex: 1,
        marginRight: 12,
    },
    input: {
        height: 44,
        fontSize: 16,
        color: '#1A1A1A',
    },
    descInput: {
        height: 30,
        fontSize: 14,
        color: '#666',
        marginTop: -4,
    },
    addButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#007AFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#007AFF',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    addButtonText: {
        color: '#FFF',
        fontSize: 30,
        fontWeight: '300',
        marginBottom: 2,
    }
});

export default TodoListScreen;