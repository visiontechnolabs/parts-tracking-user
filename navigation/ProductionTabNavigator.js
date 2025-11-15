// navigation/ProductionTabNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from '@expo/vector-icons/Ionicons';
import DashboardScreen from '../screens/production/DashboardScreen';
import StationsScreen from '../screens/production/StationsScreen';
import OperationsScreen from '../screens/production/OperationsScreen';
import AssignScreen from '../screens/production/AssignScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function ProductionTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => {
                const getTabBarIcon = (props = {}) => {
                    const { focused = false, color, size = 24 } = props;
                    let iconName;

                    if (route.name === 'Dashboard') {
                        iconName = focused ? 'grid' : 'grid-outline';
                    } else if (route.name === 'Stations') {
                        iconName = focused ? 'business' : 'business-outline';
                    } else if (route.name === 'Operations') {
                        iconName = focused ? 'settings' : 'settings-outline';
                    } else if (route.name === 'Assign') {
                        iconName = focused ? 'people' : 'people-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                };

                return {
                    tabBarIcon: getTabBarIcon,
                    tabBarActiveTintColor: '#3B82F6',
                    tabBarInactiveTintColor: '#6B7280',
                    tabBarStyle: {
                        backgroundColor: '#FFFFFF',
                        borderTopWidth: 1,
                        borderTopColor: '#E5E7EB',
                        paddingBottom: 15,
                        paddingTop: 8,
                        height: 65,
                        borderRadius: 20,
                        position: 'absolute',
                        marginHorizontal: 10,
                        marginBottom: 10,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 4 },
                        shadowOpacity: 0.1,
                        shadowRadius: 8,
                        elevation: 5,
                    },
                    headerShown: false,
                    tabBarLabelStyle: {
                        fontSize: 12,
                        fontWeight: '500',
                    },
                };
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={DashboardScreen}
                options={{
                    tabBarLabel: 'Dashboard',
                }}
            />
            <Tab.Screen
                name="Stations"
                component={StationsScreen}
                options={{
                    tabBarLabel: 'Stations',
                }}
            />
            <Tab.Screen
                name="Operations"
                component={OperationsScreen}
                options={{
                    tabBarLabel: 'Operations',
                }}
            />
            <Tab.Screen
                name="Assign"
                component={AssignScreen}
                options={{
                    tabBarLabel: 'Assign',
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarLabel: 'Profile',
                }}
            />
        </Tab.Navigator>
    );
}