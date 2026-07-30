import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import SettingsScreen from '../screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
    return (
        <Drawer.Navigator>
            <Drawer.Screen name= "Main" component={TabNavigator} options={{ title: 'Inicio'}} />
             <Drawer.Screen name= "Settings" component={SettingsScreen} options={{title: 'Ajustes'}} />
        </Drawer.Navigator>
    );
}