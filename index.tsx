import { View } from 'react-native';
import { Stack, Link } from 'expo-router';

export default function App() {
    return (
        <>
            <Stack.Screen options={{ title: "Welcome" }} />
            <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
                <Link href="/home">GO TO NAVIGATION LIST</Link>
            </View>
        </>
    );
}