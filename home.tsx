import { Link } from "expo-router";
import { Button, Text, View } from "react-native";

export default function home() {
    return(
        <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
            <Text>Navigation List</Text>
            <Link href="/email" push asChild>
                <Button title="Go to Email Screen" />
            </Link>
            <Text>User List</Text>
            <Link href="/userList" push asChild>
                <Button title="Go to User List" />
            </Link>
        </View>
    );
}