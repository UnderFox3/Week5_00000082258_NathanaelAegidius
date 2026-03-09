import { Link, useLocalSearchParams } from "expo-router";
import { Button, Text, View, Image } from "react-native";
import styles from "./AppStyles";

export default function home() {
    const { userName } = useLocalSearchParams<{ userName: string; }>();
    const { email } = useLocalSearchParams<{ email: string; }>();
    const { avatar } = useLocalSearchParams<{ avatar: string; }>();

    return(
        <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <Text>{userName}&apos;s Profile</Text>
            <Text>{email}</Text>
            <Link href="/home" push asChild>
                <Button title="Go to Home Screen" />
            </Link>
        </View>
    );
}