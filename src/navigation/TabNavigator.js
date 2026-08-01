import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeStack from './HomeStack';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
    return (
        <Tab.Navigator>
            <Tab.Screen name= "HomeTab" component={HomeStack} options={{ headerShown: false, title: 'Inicio'}} />
             <Tab.Screen name= "Profile" component={ProfileScreen} options={{ title: 'Perfil'}} />
        </Tab.Navigator>
    );
}