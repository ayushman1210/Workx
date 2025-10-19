import { Tabs } from "expo-router";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function TabsLayout() {
  return <Tabs screenOptions={{tabBarActiveTintColor:'black'}}>
    <Tabs.Screen name="index"
     options={{title:"Home",
       tabBarIcon:({color,focused})=>{
      return focused ? <AntDesign name="home" size={24} color="blue" /> :<AntDesign name="home" size={24} color="black" />}}}/>
    <Tabs.Screen name="Login" options={{title:"Login"}}/>
    </Tabs>;
}
