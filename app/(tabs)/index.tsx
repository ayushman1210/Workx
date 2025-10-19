import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Hello samriddh </Text>
      <Link href={'/Authentication'}
       style={{width:100, height:20, backgroundColor:'black', color:'white',textAlign:'center', borderRadius:8}}>Login Page </Link>
    </View>
  );
}
