// screens/designer/HistoryScreen.js
import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { CustomText } from '../../App';

const BRAND = "#3B82F6";
const BRAND_LIGHT = "#60A5FA";
const BG_SOFT = "#F5F5F5";
const CARD = "#FFFFFF";
const TEXT_DARK = "#1F2937";
const TEXT_MUTED = "#6B7280";

export default function HistoryScreen() {
    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[BRAND, BRAND_LIGHT]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerGradient}
            >
                <CustomText style={styles.title}>History</CustomText>
                <CustomText style={styles.subtitle}>View your activity history</CustomText>
            </LinearGradient>

            <ScrollView
                style={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.emptyContainer}>
                    <Ionicons name="time-outline" size={64} color={TEXT_MUTED} />
                    <CustomText style={styles.emptyText}>No history found</CustomText>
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
    emptyContainer: {
        backgroundColor: CARD,
        borderRadius: 20,
        padding: 60,
        alignItems: 'center',
        marginTop: 40,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: TEXT_DARK,
        marginTop: 16,
    },
});