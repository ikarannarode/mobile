import { useAuth, useUser } from "@clerk/clerk-expo";
import { Button, Text, View } from "react-native";
function page(){
    const {signOut}=useAuth()
    const {user}=useUser()
    console.log(user)
    const handleLogout=async()=>{
        await signOut()
        navigation.replace("sign-in")
    }
    return(
    <View>
        <Text className="text-red-500">Hello </Text>
        <Button onPress={handleLogout} title="Log out"/>   
    </View>
)}