// screens/ProfileScreen.js
import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CustomText, useAuth } from '../App';
import { useNavigation } from '@react-navigation/native';

const BRAND = "#3B82F6";
const BRAND_LIGHT = "#60A5FA";
const BG_SOFT = "#F5F5F5";
const CARD = "#FFFFFF";
const TEXT_DARK = "#1F2937";
const TEXT_MUTED = "#6B7280";

const menuItems = [
    { id: 1, icon: 'person-outline', label: 'Edit Profile', color: BRAND },
    { id: 2, icon: 'notifications-outline', label: 'Notifications', color: '#10B981' },
    { id: 3, icon: 'lock-closed-outline', label: 'Change Password', color: '#F59E0B' },
    { id: 4, icon: 'settings-outline', label: 'Settings', color: '#6366F1' },
    { id: 5, icon: 'help-circle-outline', label: 'Help & Support', color: '#8B5CF6' },
    { id: 6, icon: 'log-out-outline', label: 'Logout', color: '#EF4444' },
];

const getRoleBadgeColor = (role) => {
    const roleColors = {
        'designer': '#EF4444',
        'production': '#3B82F6',
        'operator': '#10B981',
    };
    return roleColors[role?.toLowerCase()] || '#3B82F6';
};

export default function ProfileScreen() {
    const navigation = useNavigation();
    const { setIsLoggedIn, setUser, user } = useAuth();

    const handleMenuPress = async (item) => {
        if (item.label === 'Logout') {
            Alert.alert('Logout', 'Are you sure you want to logout?', [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await AsyncStorage.removeItem('token');
                            await AsyncStorage.removeItem('user');
                            setIsLoggedIn(false);
                            setUser(null);
                            navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
                        } catch (error) {
                            console.error('Logout error:', error);
                            Alert.alert('Error', 'Failed to logout. Please try again.');
                        }
                    }
                },
            ]);
        } else {
            Alert.alert(item.label, 'Feature coming soon');
        }
    };

    const roleColor = getRoleBadgeColor(user?.role);

    return (
        <View style={styles.container}>
            <LinearGradient colors={[BRAND, BRAND_LIGHT]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerGradient}>
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <CustomText style={styles.avatarText}>{user?.name ? user.name.charAt(0).toUpperCase() : 'U'}</CustomText>
                        </View>
                    </View>
                    <CustomText style={styles.profileName}>{user?.name || 'User'}</CustomText>
                    <CustomText style={styles.profileMobile}>{user?.mobile || 'N/A'}</CustomText>
                    {user?.role && (
                        <View style={[styles.roleBadge, { backgroundColor: roleColor + '20', borderColor: roleColor }]}>
                            <CustomText style={[styles.roleText, { color: roleColor }]}>
                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                            </CustomText>
                        </View>
                    )}
                </View>
            </LinearGradient>

            <ScrollView style={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.menuContainer}>
                    {menuItems.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.menuItem} activeOpacity={0.7} onPress={() => handleMenuPress(item)}>
                            <View style={[styles.menuIconContainer, { backgroundColor: `${item.color}15` }]}>
                                <Ionicons name={item.icon} size={22} color={item.color} />
                            </View>
                            <CustomText style={styles.menuLabel}>{item.label}</CustomText>
                            <Ionicons name="chevron-forward" size={20} color={TEXT_MUTED} />
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.versionContainer}>
                    <CustomText style={styles.versionText}>Version 1.0.0</CustomText>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG_SOFT },
    headerGradient: { paddingTop: 50, paddingBottom: 40, paddingHorizontal: 24, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
    profileHeader: { alignItems: 'center' },
    avatarContainer: { position: 'relative', marginBottom: 16 },
    avatar: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255, 255, 255, 0.2)', alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#FFFFFF' },
    avatarText: { fontSize: 36, fontWeight: '700', color: '#FFFFFF' },
    profileName: { fontSize: 24, fontWeight: '700', color: '#FFFFFF', marginBottom: 4 },
    profileMobile: { fontSize: 14, color: '#FFFFFF', opacity: 0.9, marginBottom: 12 },
    roleBadge: { paddingHorizontal: 16, paddingVertical: 6, borderRadius: 12, borderWidth: 2 },
    roleText: { fontSize: 14, fontWeight: '700' },
    scrollContent: { flex: 1, paddingHorizontal: 16, marginTop: -20 },
    menuContainer: { backgroundColor: CARD, borderRadius: 16, overflow: 'hidden', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
    menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    menuIconContainer: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
    menuLabel: { flex: 1, fontSize: 15, fontWeight: '500', color: TEXT_DARK },
    versionContainer: { alignItems: 'center', paddingVertical: 20, marginBottom: 100 },
    versionText: { fontSize: 13, color: TEXT_MUTED },
});