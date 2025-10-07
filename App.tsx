import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { InventoryProvider } from './src/context/InventoryContext';

// Import screens
import AddEditProductScreen from './src/screens/AddEditProductScreen';
import AnalyticsScreen from './src/screens/AnalyticsScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import InventoryScreen from './src/screens/InventoryScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import SalesScreen from './src/screens/SalesScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const InventoryStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="InventoryList" component={InventoryScreen} options={{ title: 'Inventory' }} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Product Details' }} />
    <Stack.Screen name="AddEditProduct" component={AddEditProductScreen} options={{ title: 'Add Product' }} />
  </Stack.Navigator>
);

export default function App() {
  return (
    <InventoryProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: string;
              if (route.name === 'Dashboard') iconName = focused ? 'grid' : 'grid-outline';
              else if (route.name === 'Inventory') iconName = focused ? 'cube' : 'cube-outline';
              else if (route.name === 'Sales') iconName = focused ? 'cash' : 'cash-outline';
              else if (route.name === 'Analytics') iconName = focused ? 'stats-chart' : 'stats-chart-outline';
              else if (route.name === 'Notifications') iconName = focused ? 'notifications' : 'notifications-outline';
              else iconName = 'help-outline';
              
              return <Icon name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#007AFF',
            tabBarInactiveTintColor: 'gray',
            headerShown: false,
          })}
        >
          <Tab.Screen name="Dashboard" component={DashboardScreen} />
          <Tab.Screen name="Inventory" component={InventoryStack} />
          <Tab.Screen name="Sales" component={SalesScreen} />
          <Tab.Screen name="Analytics" component={AnalyticsScreen} />
          <Tab.Screen name="Notifications" component={NotificationsScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </InventoryProvider>
  );
}
