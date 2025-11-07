import { SignedIn, SignedOut, useUser } from "@clerk/clerk-expo";
import { Link } from "expo-router";
import { Text, View } from "react-native";
import './global.css';

export default function Page(){
    const{user}=useUser()
    console.log(user)
    return(<View>
        <SignedIn>
            <Text className="text-red-500 text-5xl">Hello {user?.emailAddresses[0].emailAddress}</Text>
            </SignedIn>
    <SignedOut><Link href="/sign-in"><Text>Sign In</Text></Link><Link href="/sign-up"><Text>Sign Up</Text></Link></SignedOut>
    </View>)
}

