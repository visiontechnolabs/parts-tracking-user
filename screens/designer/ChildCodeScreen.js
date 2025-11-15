// screens/designer/ChildCodeScreen.js
import React, { useState, useCallback } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl, Alert, Modal, TextInput } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText } from '../../App';
import { useNavigation, useRoute, useFocusEffect } from '@react-navigation/native';
import { getChildCodes, addChildCode } from '../../services/lcodeService';

const BRAND = "#3B82F6";
const BRAND_LIGHT = "#60A5FA";
const BG_SOFT = "#F5F5F5";
const CARD = "#FFFFFF";
const TEXT_DARK = "#1F2937";
const TEXT_MUTED = "#6B7280";
const GREEN = "#10B981";
const RED = "#EF4444";
const BORDER = "#E5E7EB";

export default function ChildCodeScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { lcode, parentId, lcodeTitle } = route.params;

    const [childCodes, setChildCodes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [code, setCode] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch Child Codes
    const fetchChildCodes = async (isRefreshing = false) => {
        if (!isRefreshing) {
            setLoading(true);
        }

        try {
            const result = await getChildCodes(parentId);

            if (result.success) {
                setChildCodes(result.childCodes || []);
            } else {
                if (result.message && !result.message.toLowerCase().includes('no child codes')) {
                    Alert.alert('Error', result.message);
                }
                setChildCodes([]);
            }
        } catch (error) {
            console.error('Fetch child codes error:', error);
            Alert.alert('Error', 'Failed to load child codes. Please try again.');
            setChildCodes([]);
        } finally {
            setLoading(false);
            if (isRefreshing) {
                setRefreshing(false);
            }
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchChildCodes();
        }, [parentId])
    );

    const onRefresh = useCallback(() => {
        setRefreshing(true);
        fetchChildCodes(true);
    }, [parentId]);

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

    const handleAddChildCode = async () => {
        if (!code.trim()) {
            Alert.alert('Validation Error', 'Please enter child code');
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await addChildCode(parentId, code);

            if (result.success) {
                setModalVisible(false);
                setCode('');
                Alert.alert('Success', result.message || 'Child code added successfully!');
                fetchChildCodes();
            } else {
                Alert.alert('Error', result.message);
            }
        } catch (error) {
            console.error('Add child code error:', error);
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
                <View style={styles.headerContent}>
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                    <View style={styles.headerTextContainer}>
                        <CustomText style={styles.title}>Child Codes</CustomText>
                        <CustomText style={styles.subtitle}>{lcodeTitle || 'L Code'}</CustomText>
                    </View>
                </View>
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
                {/* Parent L Code Info */}
                <View style={styles.parentInfoCard}>
                    <View style={styles.parentIconContainer}>
                        <Ionicons name="settings" size={20} color={BRAND} />
                    </View>
                    <View style={styles.parentInfo}>
                        <CustomText style={styles.parentLabel}>Parent L Code</CustomText>
                        <CustomText style={styles.parentValue}>{lcode.lcode}</CustomText>
                    </View>
                </View>

                {/* Count Badge */}
                <View style={styles.countBadge}>
                    <Ionicons name="git-branch" size={18} color={BRAND} />
                    <CustomText style={styles.countText}>
                        {childCodes.length} Child Code{childCodes.length !== 1 ? 's' : ''} Found
                    </CustomText>
                </View>

                {/* Loading State */}
                {loading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color={BRAND} />
                        <CustomText style={styles.loadingText}>Loading child codes...</CustomText>
                    </View>
                ) : childCodes.length === 0 ? (
                    /* Empty State */
                    <View style={styles.emptyContainer}>
                        <Ionicons name="git-branch-outline" size={64} color={TEXT_MUTED} />
                        <CustomText style={styles.emptyText}>No child codes found</CustomText>
                        <CustomText style={styles.emptySubtext}>
                            Add your first child code using the + button below
                        </CustomText>
                    </View>
                ) : (
                    /* Child Codes List */
                    <View style={styles.childCodesContainer}>
                        {childCodes.map((childCode, index) => (
                            <TouchableOpacity
                                key={childCode.id}
                                style={styles.childCodeCard}
                                activeOpacity={0.7}
                            >
                                <View style={styles.cardLeft}>
                                    <LinearGradient
                                        colors={[GREEN, '#34D399']}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 1 }}
                                        style={styles.iconBadge}
                                    >
                                        <CustomText style={styles.indexText}>#{index + 1}</CustomText>
                                    </LinearGradient>
                                </View>

                                <View style={styles.cardContent}>
                                    <View style={styles.codeRow}>
                                        <Ionicons name="barcode-outline" size={16} color={TEXT_MUTED} />
                                        <CustomText style={styles.childCodeValue}>{childCode.lcode}</CustomText>
                                    </View>

                                    <View style={styles.dateRow}>
                                        <Ionicons name="calendar-outline" size={14} color={TEXT_MUTED} />
                                        <CustomText style={styles.dateText}>Created: {formatDate(childCode.created_at)}</CustomText>
                                    </View>

                                    {childCode.isActive === '1' && (
                                        <View style={[styles.statusBadge, { backgroundColor: `${GREEN}15`, borderColor: GREEN }]}>
                                            <View style={[styles.statusDot, { backgroundColor: GREEN }]} />
                                            <CustomText style={[styles.statusText, { color: GREEN }]}>Active</CustomText>
                                        </View>
                                    )}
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

            {/* Add Child Code Modal */}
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
                        <View style={styles.modalHeader}>
                            <CustomText style={styles.modalTitle}>Add Child Code</CustomText>
                            <TouchableOpacity
                                onPress={() => {
                                    if (!isSubmitting) {
                                        setModalVisible(false);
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
                            {/* Parent Info */}
                            <View style={styles.modalParentInfo}>
                                <CustomText style={styles.modalParentLabel}>Parent L Code:</CustomText>
                                <CustomText style={styles.modalParentValue}>{lcode.lcode}</CustomText>
                            </View>

                            {/* Code Field */}
                            <View style={styles.fieldGroup}>
                                <View style={styles.fieldLabelRow}>
                                    <Ionicons name="barcode-outline" size={18} color={BRAND} />
                                    <CustomText style={styles.fieldLabel}>Child Code</CustomText>
                                    <CustomText style={styles.requiredStar}>*</CustomText>
                                </View>
                                <View style={styles.inputWrapper}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Enter child code (e.g., 1611202503)"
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
                                    Child code will be linked to the parent L Code
                                </CustomText>
                            </View>

                            {/* Submit Button */}
                            <TouchableOpacity
                                style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                                activeOpacity={0.8}
                                onPress={handleAddChildCode}
                                disabled={isSubmitting}
                            >
                                <Ionicons
                                    name={isSubmitting ? "hourglass-outline" : "checkmark-circle-outline"}
                                    size={20}
                                    color="#FFFFFF"
                                />
                                <CustomText style={styles.submitButtonText}>
                                    {isSubmitting ? 'Adding Child Code...' : 'Add Child Code'}
                                </CustomText>
                            </TouchableOpacity>

                            {/* Cancel Button */}
                            <TouchableOpacity
                                style={styles.cancelButton}
                                activeOpacity={0.8}
                                onPress={() => {
                                    setModalVisible(false);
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
        paddingTop: 50,
        paddingBottom: 25,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    headerTextContainer: {
        flex: 1,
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
        paddingHorizontal: 16,
        marginTop: -20,
    },
    parentInfoCard: {
        backgroundColor: CARD,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    parentIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: `${BRAND}15`,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    parentInfo: {
        flex: 1,
    },
    parentLabel: {
        fontSize: 12,
        color: TEXT_MUTED,
        marginBottom: 4,
    },
    parentValue: {
        fontSize: 16,
        fontWeight: '700',
        color: TEXT_DARK,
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
    childCodesContainer: {
        gap: 12,
        marginBottom: 100,
    },
    childCodeCard: {
        backgroundColor: CARD,
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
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
    indexText: {
        fontSize: 20,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    cardContent: {
        flex: 1,
    },
    codeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 8,
    },
    childCodeValue: {
        fontSize: 16,
        color: TEXT_DARK,
        fontWeight: '700',
    },
    dateRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 8,
    },
    dateText: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        borderWidth: 1,
        gap: 6,
        alignSelf: 'flex-start',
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
        maxHeight: '70%',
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
    modalParentInfo: {
        backgroundColor: `${BRAND}10`,
        borderRadius: 12,
        padding: 12,
        marginBottom: 20,
    },
    modalParentLabel: {
        fontSize: 12,
        color: TEXT_MUTED,
        marginBottom: 4,
    },
    modalParentValue: {
        fontSize: 16,
        fontWeight: '700',
        color: BRAND,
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