// screens/LoginScreen.js
import React, { useState } from 'react';
import { StyleSheet, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CustomText, useAuth } from '../App';
import { useNavigation } from '@react-navigation/native';
import { login } from '../services/authService';

const BRAND = '#3B82F6';
const BRAND_DARK = '#1D4ED8';
const BG_SOFT = '#F5F5F5';
const CARD = '#FFFFFF';
const TEXT_DARK = '#1F2A37';
const TEXT_MUTED = '#6B7280';
const BORDER = '#E5E7EB';
const RED = '#EF4444';

export default function LoginScreen() {
    const navigation = useNavigation();
    const { setIsLoggedIn, setUser } = useAuth();
    const [mobile, setMobile] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async () => {
        // Validation
        if (!mobile || !password) {
            Alert.alert('Error', 'Please enter both mobile number and password');
            return;
        }

        if (!/^\d{10}$/.test(mobile)) {
            Alert.alert('Error', 'Please enter a valid 10-digit mobile number');
            return;
        }

        setIsLoading(true);

        try {
            // Call login API
            const result = await login(mobile, password);

            if (result.success) {
                // Store token and user data
                await AsyncStorage.setItem('token', result.token);
                await AsyncStorage.setItem('user', JSON.stringify(result.user));

                // Update auth context
                setUser(result.user);
                setIsLoggedIn(true);

                // Navigate to main screen
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Main' }],
                });

                // Reset form
                setMobile('');
                setPassword('');
            } else {
                Alert.alert('Login Failed', result.message);
            }
        } catch (error) {
            console.error('Login error:', error);
            Alert.alert('Error', 'An unexpected error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >
            {/* Header with Gradient */}
            <LinearGradient
                colors={[BRAND, BRAND_DARK]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.headerGradient}
            >
                <View style={styles.logoContainer}>
                    <View style={styles.logoCircle}>
                        <Ionicons name="cube" size={48} color="#FFFFFF" />
                    </View>
                    <CustomText style={styles.logoText}>Parts Tracking</CustomText>
                    <CustomText style={styles.logoSubtext}>User Portal</CustomText>
                </View>
            </LinearGradient>

            {/* Login Card */}
            <View style={styles.loginCard}>
                <View style={styles.cardHeader}>
                    <CustomText style={styles.welcomeText}>Welcome Back!</CustomText>
                    <CustomText style={styles.subtitle}>Login to access your account</CustomText>
                </View>

                {/* Mobile Number Field */}
                <View style={styles.fieldGroup}>
                    <View style={styles.fieldLabelRow}>
                        <Ionicons name="call" size={16} color={BRAND} />
                        <CustomText style={styles.fieldLabel}>Mobile Number</CustomText>
                    </View>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="call-outline" size={20} color={TEXT_MUTED} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your mobile number"
                            placeholderTextColor={TEXT_MUTED}
                            keyboardType="phone-pad"
                            maxLength={10}
                            value={mobile}
                            onChangeText={setMobile}
                            editable={!isLoading}
                        />
                    </View>
                </View>

                {/* Password Field */}
                <View style={styles.fieldGroup}>
                    <View style={styles.fieldLabelRow}>
                        <Ionicons name="lock-closed" size={16} color={BRAND} />
                        <CustomText style={styles.fieldLabel}>Password</CustomText>
                    </View>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="lock-closed-outline" size={20} color={TEXT_MUTED} style={styles.inputIcon} />
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            placeholder="Enter your password"
                            placeholderTextColor={TEXT_MUTED}
                            secureTextEntry={!showPassword}
                            value={password}
                            onChangeText={setPassword}
                            editable={!isLoading}
                        />
                        <TouchableOpacity
                            onPress={() => setShowPassword(!showPassword)}
                            style={styles.eyeIcon}
                            disabled={isLoading}
                        >
                            <Ionicons
                                name={showPassword ? "eye-outline" : "eye-off-outline"}
                                size={20}
                                color={TEXT_MUTED}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Forgot Password */}
                <TouchableOpacity
                    style={styles.forgotPassword}
                    disabled={isLoading}
                >
                    <CustomText style={styles.forgotPasswordText}>Forgot Password?</CustomText>
                </TouchableOpacity>

                {/* Login Button */}
                <TouchableOpacity
                    style={[styles.loginButton, isLoading && styles.loginButtonDisabled]}
                    activeOpacity={0.8}
                    onPress={handleLogin}
                    disabled={isLoading}
                >
                    <LinearGradient
                        colors={[BRAND, BRAND_DARK]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.loginButtonGradient}
                    >
                        {isLoading ? (
                            <>
                                <Ionicons name="hourglass-outline" size={20} color="#FFFFFF" />
                                <CustomText style={styles.loginButtonText}>Logging in...</CustomText>
                            </>
                        ) : (
                            <>
                                <Ionicons name="log-in-outline" size={20} color="#FFFFFF" />
                                <CustomText style={styles.loginButtonText}>Login</CustomText>
                            </>
                        )}
                    </LinearGradient>
                </TouchableOpacity>

                {/* Register Link */}
                <View style={styles.registerContainer}>
                    <CustomText style={styles.registerText}>Don't have an account? </CustomText>
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Register')}
                        disabled={isLoading}
                    >
                        <CustomText style={styles.registerLink}>Register Now</CustomText>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <CustomText style={styles.footerText}>© 2024 Parts Tracking User</CustomText>
                <CustomText style={styles.footerText}>Version 1.0.0</CustomText>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: BG_SOFT,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 40,
    },
    headerGradient: {
        paddingTop: 50,
        paddingBottom: 40,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    logoText: {
        fontSize: 28,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    logoSubtext: {
        fontSize: 16,
        color: '#FFFFFF',
        opacity: 0.9,
    },
    loginCard: {
        backgroundColor: CARD,
        borderRadius: 24,
        padding: 16,
        marginHorizontal: 10,
        marginTop: -20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    cardHeader: {
        marginBottom: 24,
    },
    welcomeText: {
        fontSize: 24,
        fontWeight: '700',
        color: TEXT_DARK,
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: TEXT_MUTED,
    },
    fieldGroup: {
        marginBottom: 20,
    },
    fieldLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        gap: 6,
    },
    fieldLabel: {
        fontSize: 14,
        color: TEXT_DARK,
        fontWeight: '600',
    },
    inputWrapper: {
        height: 52,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: BORDER,
        backgroundColor: '#F6F8FA',
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    inputIcon: {
        marginRight: 12,
    },
    input: {
        fontSize: 15,
        color: TEXT_DARK,
        flex: 1,
    },
    eyeIcon: {
        padding: 5,
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: 24,
    },
    forgotPasswordText: {
        fontSize: 13,
        color: BRAND,
        fontWeight: '600',
    },
    loginButton: {
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: BRAND,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    loginButtonDisabled: {
        opacity: 0.7,
    },
    loginButtonGradient: {
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    loginButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    registerContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    registerText: {
        fontSize: 14,
        color: TEXT_MUTED,
    },
    registerLink: {
        fontSize: 14,
        color: BRAND,
        fontWeight: '700',
    },
    footer: {
        alignItems: 'center',
        marginTop: 40,
        gap: 4,
    },
    footerText: {
        fontSize: 12,
        color: TEXT_MUTED,
    },
});