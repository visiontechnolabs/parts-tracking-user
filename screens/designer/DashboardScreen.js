// screens/designer/DashboardScreen.js
import React from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText, useAuth } from '../../App';

const { width } = Dimensions.get('window');

const BRAND = "#3B82F6";
const BRAND_LIGHT = "#60A5FA";
const BG_SOFT = "#F5F5F5";
const CARD = "#FFFFFF";
const TEXT_DARK = "#1F2937";
const TEXT_MUTED = "#6B7280";
const GREEN = "#10B981";
const BLUE = "#3B82F6";
const ORANGE = "#F59E0B";

const statsData = [
    { icon: 'code-slash-outline', value: 0, label: "Total L Codes", color: BLUE, bgColor: '#E8F1FC' },
    { icon: 'git-branch-outline', value: 0, label: "Child Codes", color: GREEN, bgColor: '#E8F5F1' },
    { icon: 'time-outline', value: 0, label: "Recent Items", color: ORANGE, bgColor: '#FEF3E2' },
];

export default function DashboardScreen() {
    const { user } = useAuth();

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[BRAND, BRAND_LIGHT]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerGradient}
            >
                <CustomText style={styles.welcomeText}>
                    Welcome, {user?.name || 'Designer'}!
                </CustomText>
                <CustomText style={styles.subtitle}>Designer Dashboard</CustomText>
            </LinearGradient>

            <ScrollView
                style={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.statsContainer}>
                    {statsData.map((item, index) => (
                        <TouchableOpacity key={index} style={styles.statCard} activeOpacity={0.7}>
                            <View style={[styles.iconContainer, { backgroundColor: item.bgColor }]}>
                                <Ionicons name={item.icon} size={24} color={item.color} />
                            </View>
                            <CustomText style={styles.statValue}>{item.value}</CustomText>
                            <CustomText style={styles.statLabel}>{item.label}</CustomText>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.emptyContainer}>
                    <Ionicons name="cube-outline" size={64} color={TEXT_MUTED} />
                    <CustomText style={styles.emptyText}>No data available</CustomText>
                </View>
            </ScrollView>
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
    welcomeText: {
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
    statsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    statCard: {
        backgroundColor: CARD,
        borderRadius: 20,
        padding: 20,
        width: (width - 48) / 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 16,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 32,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 13,
        fontWeight: '500',
        color: TEXT_MUTED,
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
    },
});