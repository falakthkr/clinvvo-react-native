import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
} from 'react-native';
import { Edit2, Trash2, CheckCircle2, Clock, List as ListIcon } from 'lucide-react-native';

const TaskItem = ({ item, onEdit, onDelete, onChangeStatus, onPress }) => {

    const getStatusInfo = (status) => {
        switch (status) {
            case 'LIST': return { label: 'In List', color: '#6B7280', icon: ListIcon };
            case 'TODO': return { label: 'Todo', color: '#3B82F6', icon: Clock };
            case 'PROGRESS': return { label: 'In Progress', color: '#F59E0B', icon: CheckCircle2 };
            default: return { label: status, color: '#9CA3AF', icon: ListIcon };
        }
    };

    const statusInfo = getStatusInfo(item.status);
    const StatusIcon = statusInfo.icon;

    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <TouchableOpacity
                    style={styles.titleContainer}
                    onPress={onPress}
                >
                    <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: statusInfo.color + '20' }]}>
                        <StatusIcon size={12} color={statusInfo.color} />
                        <Text style={[styles.statusText, { color: statusInfo.color }]}>{statusInfo.label}</Text>
                    </View>
                </TouchableOpacity>
                <View style={styles.headerActions}>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => onEdit(item)}
                    >
                        <Edit2 size={18} color="#3B82F6" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() => onDelete(item.id)}
                    >
                        <Trash2 size={18} color="#EF4444" />
                    </TouchableOpacity>
                </View>
            </View>

            <TouchableOpacity onPress={onPress}>
                <Text style={styles.description} numberOfLines={3}>{item.description}</Text>
            </TouchableOpacity>

            <View style={styles.statusFooter}>
                <Text style={styles.moveText}>Move to:</Text>
                <View style={styles.statusSelectors}>
                    {['LIST', 'TODO', 'PROGRESS'].filter(s => s !== item.status).map((s) => (
                        <TouchableOpacity
                            key={s}
                            style={styles.statusButton}
                            onPress={() => onChangeStatus(item.id, s)}
                        >
                            <Text style={styles.statusButtonText}>{s.toLowerCase()}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </View>
    );
};



const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F3F4F6',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 10,
    },
    titleContainer: {
        flex: 1,
        marginRight: 8,
    },
    headerActions: {
        flexDirection: 'row',
        gap: 8,
    },
    iconButton: {
        padding: 8,
        backgroundColor: '#F9FAFB',
        borderRadius: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 4,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 99,
        alignSelf: 'flex-start',
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
        marginLeft: 4,
        textTransform: 'uppercase',
    },
    description: {
        fontSize: 14,
        color: '#4B5563',
        lineHeight: 20,
        marginBottom: 16,
    },
    statusFooter: {
        flexDirection: 'row',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    moveText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#9CA3AF',
        marginRight: 8,
    },
    statusSelectors: {
        flexDirection: 'row',
        gap: 8,
        flex: 1,
    },
    statusButton: {
        backgroundColor: '#EFF6FF',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    statusButtonText: {
        fontSize: 11,
        fontWeight: '600',
        color: '#3B82F6',
    }
});

export default TaskItem;
