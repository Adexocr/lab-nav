import { View, Text, Button } from 'react-native';

export default function HomeScreen ({ navigation }) {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <Text>Home Screen</Text>
            <Button title="Ver detalle" onPress={() => navigation.navigate('Detail', { id: 1})} />
        </View>
    );
}