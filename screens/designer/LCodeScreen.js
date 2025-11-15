// screens/designer/LCodeScreen.js
import React, { useState, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert, Modal, TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText } from '../../App';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { getLCodes, addLCode } from '../../services/lcodeService';

const BRAND = "#3B82F6";
const BRAND_LIGHT = "#60A5FA";
const BG_SOFT = "#F5F5F5";
const CARD = "#FFFFFF";
const TEXT_DARK = "#1F2937";
const TEXT_MUTED = "#6B7280";
const GREEN = "#10B981";
const RED = "#EF4444";
const BORDER = "#E5E7EB";

export default function LCodeScreen() {
    const [lcodes, setLcodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [title, setTitle] = useState('');
    const [code, setCode] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigation = useNavigation();

    // Fetch L Codes
    const fetchLCodes = async (isRefreshing = false) => {
        if (!isRefreshing) {
            setLoading(true);
        }

        try {
            const result = await getLCodes();

            if (result.success) {
                setLcodes(result.lcodes || []);
            } else {
                if (result.message && !result.message.toLowerCase().includes('no l codes')) {
                    Alert.alert('Error', result.message);
                }
                setLcodes([]);
            }
        } catch (error) {
            console.error('Fetch L Codes error:', error);
            Alert.alert('Error', 'Failed to load L Codes. Please try again.');
            setLcodes([]);
        } finally {
            setLoading(false);
            if (isRefreshing) {
                setRefreshing(false);
            }
        }
    };

    // Fetch L Codes when screen is focused
    useFocusEffect(
        useCallback(() => {
            fetchLCodes();
        }, [])
    );

    // Pull to refresh
    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchLCodes(true);
    }, []);

    // Format date
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        } catch (error) {
            return dateString;
        }
    };

    // Handle Add L Code
    const handleAddLCode = async () => {
        if (!title.trim()) {
            Alert.alert('Validation Error', 'Please enter title');
            return;
        }
        if (!code.trim()) {
            Alert.alert('Validation Error', 'Please enter code');
            return;
        }

        setIsSubmitting(true);

        try {
            // Call API to add L Code
            const result = await addLCode(title, code);

            if (result.success) {
                setModalVisible(false);
                setTitle('');
                setCode('');
                Alert.alert('Success', result.message || 'L Code added successfully!');
                // Refresh the list
                fetchLCodes();
            } else {
                Alert.alert('Error', result.message);
            }
        } catch (error) {
            console.error('Add L Code error:', error);
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[BRAND, BRAND_LIGHT]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerGradient}
            >
                <CustomText style={styles.title}>L Code Management</CustomText>
                <CustomText style={styles.subtitle}>Manage L Codes and Child Codes</CustomText>
            </LinearGradient>

            <ScrollView
                style={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={BRAND}
                        colors={[BRAND]}
                    />
                }
            >
                {/* Count Badge */}
                <View style={styles.countBadge}>
                    <Ionicons name="settings" size={18} color={BRAND} />
                    <CustomText style={styles.countText}>
                        {lcodes.length} L Code{lcodes.length !== 1 ? 's' : ''} Found
                    </CustomText>
                </View>

                {/* Loading State */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={BRAND} />
                        <CustomText style={styles.loadingText}>Loading L Codes...</CustomText>
                    </View>
                ) : lcodes.length === 0 ? (
                    /* Empty State */
                    <View style={styles.emptyContainer}>
                        <Ionicons name="settings-outline" size={64} color={TEXT_MUTED} />
                        <CustomText style={styles.emptyText}>No L Codes found</CustomText>
                        <CustomText style={styles.emptySubtext}>
                            Add your first L Code using the + button below
                        </CustomText>
                    </View>
                ) : (
                    /* L Codes List */
                    <View style={styles.lcodesContainer}>
                        {lcodes.map((lcode) => (
                            <TouchableOpacity
                                key={lcode.id}
                                style={styles.lcodeCard}
                                activeOpacity={0.7}
                                onPress={() => navigation.navigate('ChildCode', {
                                    lcode: lcode,
                                    parentId: lcode.id,
                                    lcodeTitle: lcode.title
                                })}
                            >
                                <View style={styles.cardLeft}>
                                    <LinearGradient
                                        colors={[BRAND, BRAND_LIGHT]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.iconBadge}
                                    >
                                        <Ionicons name="settings" size={28} color="#FFFFFF" />
                                    </LinearGradient>
                                </View>

                                <View style={styles.cardContent}>
                                    <View style={styles.cardHeader}>
                                        <CustomText style={styles.lcodeTitle}>{lcode.title}</CustomText>
                                        {lcode.isActive === '1' && (
                                            <View style={[styles.statusBadge, { backgroundColor: `${GREEN}15`, borderColor: GREEN }]}>
                                                <View style={[styles.statusDot, { backgroundColor: GREEN }]} />
                                                <CustomText style={[styles.statusText, { color: GREEN }]}>Active</CustomText>
                                            </View>
                                        )}
                                    </View>

                                    <View style={styles.codeRow}>
                                        <Ionicons name="barcode-outline" size={16} color={TEXT_MUTED} />
                                        <CustomText style={styles.lcodeCode}>{lcode.lcode}</CustomText>
                                    </View>

                                    <View style={styles.dateRow}>
                                        <Ionicons name="calendar-outline" size={14} color={TEXT_MUTED} />
                                        <CustomText style={styles.dateText}>Created: {formatDate(lcode.created_at)}</CustomText>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
            </ScrollView>

            {/* Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.8}
                onPress={() => setModalVisible(true)}
            >
                <LinearGradient
                    colors={[BRAND, BRAND_LIGHT]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.fabGradient}
                >
                    <Ionicons name="add" size={28} color="#FFFFFF" />
                </LinearGradient>
            </TouchableOpacity>

            {/* Add L Code Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    if (!isSubmitting) {
                        setModalVisible(false);
                    }
                }}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        {/* Modal Header */}
                        <View style={styles.modalHeader}>
                            <CustomText style={styles.modalTitle}>Add New L Code</CustomText>
                            <TouchableOpacity
                                onPress={() => {
                                    if (!isSubmitting) {
                                        setModalVisible(false);
                                        setTitle('');
                                        setCode('');
                                    }
                                }}
                                style={styles.closeButton}
                                disabled={isSubmitting}
                            >
                                <Ionicons name="close" size={24} color={TEXT_DARK} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* Title Field */}
                            <View style={styles.fieldGroup}>
                                <View style={styles.fieldLabelRow}>
                                    <Ionicons name="text-outline" size={18} color={BRAND} />
                                    <CustomText style={styles.fieldLabel}>Title</CustomText>
                                    <CustomText style={styles.requiredStar}>*</CustomText>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter title (e.g., bisleri200ml)"
                                        placeholderTextColor={TEXT_MUTED}
                                        value={title}
                                        onChangeText={setTitle}
                                        editable={!isSubmitting}
                                    />
                                </View>
                            </View>

                            {/* Code Field */}
                            <View style={styles.fieldGroup}>
                                <View style={styles.fieldLabelRow}>
                                    <Ionicons name="barcode-outline" size={18} color={BRAND} />
                                    <CustomText style={styles.fieldLabel}>L Code</CustomText>
                                    <CustomText style={styles.requiredStar}>*</CustomText>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter code (e.g., 1511202501)"
                                        placeholderTextColor={TEXT_MUTED}
                                        keyboardType="numeric"
                                        value={code}
                                        onChangeText={setCode}
                                        editable={!isSubmitting}
                                    />
                                </View>
                            </View>

                            {/* Info Box */}
                            <View style={styles.infoBox}>
                                <Ionicons name="information-circle" size={20} color={BRAND} />
                                <CustomText style={styles.infoText}>
                                    All fields marked with * are required
                                </CustomText>
                            </View>

                            {/* Submit Button */}
                            <TouchableOpacity
                                style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                                activeOpacity={0.8}
                                onPress={handleAddLCode}
                                disabled={isSubmitting}
                            >
                                <Ionicons
                                    name={isSubmitting ? "hourglass-outline" : "checkmark-circle-outline"}
                                    size={20}
                                    color="#FFFFFF"
                                />
                                <CustomText style={styles.submitButtonText}>
                                    {isSubmitting ? 'Adding L Code...' : 'Add L Code'}
                                </CustomText>
                            </TouchableOpacity>

                            {/* Cancel Button */}
                            <TouchableOpacity
                                style={styles.cancelButton}
                                activeOpacity={0.8}
                                onPress={() => {
                                    setModalVisible(false);
                                    setTitle('');
                                    setCode('');
                                }}
                                disabled={isSubmitting}
                            >
                                <CustomText style={styles.cancelButtonText}>Cancel</CustomText>
                            </TouchableOpacity>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BG_SOFT,
    },
    headerGradient: {
        paddingTop: 40,
        paddingBottom: 8,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#FFFFFF',
        opacity: 0.9,
    },
    scrollContent: {
        flex: 1,
        paddingHorizontal: 10,
        marginTop: 20,
    },
    countBadge: {
        backgroundColor: CARD,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    countText: {
        fontSize: 14,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    loadingContainer: {
        backgroundColor: CARD,
        borderRadius: 20,
        padding: 60,
        alignItems: 'center',
        marginBottom: 16,
    },
    loadingText: {
        fontSize: 14,
        color: TEXT_MUTED,
        marginTop: 12,
    },
    emptyContainer: {
        backgroundColor: CARD,
        borderRadius: 20,
        padding: 60,
        alignItems: 'center',
        marginBottom: 100,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: TEXT_DARK,
        marginTop: 16,
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: TEXT_MUTED,
        textAlign: 'center',
        lineHeight: 20,
    },
    lcodesContainer: {
        gap: 12,
        marginBottom: 100,
    },
    lcodeCard: {
        backgroundColor: CARD,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        // alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    cardLeft: {
        marginRight: 16,
    },
    iconBadge: {
        width: 56,
        height: 56,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContent: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    lcodeTitle: {
        fontSize: 17,
        fontWeight: '700',
        color: TEXT_DARK,
        flex: 1,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        gap: 6,
        marginLeft: 8,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 11,
        fontWeight: '700',
    },
    codeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 6,
    },
    lcodeCode: {
        fontSize: 14,
        color: TEXT_DARK,
        fontWeight: '600',
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dateText: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
    chevronContainer: {
        marginLeft: 8,
    },
    fab: {
        position: 'absolute',
        bottom: 90,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    fabGradient: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: CARD,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        maxHeight: '80%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: TEXT_DARK,
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: BG_SOFT,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fieldGroup: {
        marginBottom: 20,
    },
    fieldLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 8,
    },
    fieldLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: TEXT_DARK,
    },
    requiredStar: {
        fontSize: 15,
        color: RED,
        fontWeight: '700',
    },
    inputWrapper: {
        height: 50,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: BORDER,
        backgroundColor: '#F9FAFB',
        paddingHorizontal: 14,
        justifyContent: 'center',
    },
    input: {
        fontSize: 15,
        color: TEXT_DARK,
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        backgroundColor: `${BRAND}10`,
        borderRadius: 12,
        padding: 12,
        marginBottom: 20,
    },
    infoText: {
        flex: 1,
        fontSize: 13,
        color: TEXT_DARK,
        lineHeight: 18,
    },
    submitButton: {
        backgroundColor: BRAND,
        borderRadius: 14,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
        marginBottom: 12,
        shadowColor: BRAND,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    submitButtonDisabled: {
        opacity: 0.7,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    cancelButton: {
        backgroundColor: `${TEXT_MUTED}15`,
        borderRadius: 14,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cancelButtonText: {
        color: TEXT_MUTED,
        fontSize: 16,
        fontWeight: '600',
    },
});