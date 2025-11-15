import 'react-native-gesture-handler';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Text, View, Platform as RNPlatform, ActivityIndicator } from 'react-native';
import * as Font from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './screens/LoginScreen';
import DesignerTabNavigator from './navigation/DesignerTabNavigator';
import ProductionTabNavigator from './navigation/ProductionTabNavigator';
import OperatorTabNavigator from './navigation/OperatorTabNavigator';
import ChildCodeScreen from './screens/designer/ChildCodeScreen';

const Stack = createStackNavigator();
const TextContext = createContext();
const AuthContext = createContext();

export const useTextStyle = () => {
  const context = useContext(TextContext);
  if (!context) {
    throw new Error('useTextStyle must be used within TextProvider');
  }
  return context;
};

export const CustomText = ({ style, children, ...props }) => {
  const { fontFamily } = useTextStyle();
  return (
    <Text style={[{ fontFamily }, style]} {...props}>
      {children}
    </Text>
  );
};

export const TextProvider = ({ children }) => {
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
          ...Ionicons.font,
        });
      } catch (error) {
        console.warn('Font load failed:', error);
      } finally {
        setFontsLoaded(true);
      }
    }
    loadFonts();
  }, []);

  const textStyle = {
    fontFamily: fontsLoaded && RNPlatform.OS === 'android' ? 'Poppins-Regular' : undefined,
  };

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={{ marginTop: 12, fontSize: 14, color: '#6B7280' }}>Loading...</Text>
      </View>
    );
  }

  return <TextContext.Provider value={textStyle}>{children}</TextContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

// Get the appropriate TabNavigator based on user role
const getTabNavigatorForRole = (role) => {
  const userRole = role?.toLowerCase();

  switch (userRole) {
    case 'designer':
      return DesignerTabNavigator;
    case 'production':
      return ProductionTabNavigator;
    case 'operator':
      return OperatorTabNavigator;
    default:
      return DesignerTabNavigator;
  }
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const userData = await AsyncStorage.getItem('user');

      if (token && userData) {
        setIsLoggedIn(true);
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error checking auth:', error);
    } finally {
      setIsCheckingAuth(false);
    }
  };

  if (isCheckingAuth) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F5F5' }}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={{ marginTop: 12, fontSize: 14, color: '#6B7280' }}>Loading...</Text>
      </View>
    );
  }

  const MainTabNavigator = user?.role ? getTabNavigatorForRole(user.role) : DesignerTabNavigator;

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, user, setUser }}>
      <TextProvider>
        <NavigationContainer>
          <Stack.Navigator
            initialRouteName={isLoggedIn ? 'Main' : 'Login'}
            screenOptions={{ headerShown: false }}
          >
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Main" component={MainTabNavigator} />
            <Stack.Screen name="ChildCode" component={ChildCodeScreen} />
          </Stack.Navigator>
          <StatusBar style="auto" />
        </NavigationContainer>
      </TextProvider>
    </AuthContext.Provider>
  );
}