import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { useFonts } from 'expo-font'
import { Slot } from 'expo-router'
import * as SplashScreen from 'expo-splash-screen'
import { useEffect } from 'react'
import './global.css'

SplashScreen.preventAutoHideAsync()


export default function RootLayout() {
    const publishableKey="pk_test_ZWxlY3RyaWMtbW90aC0wLmNsZXJrLmFjY291bnRzLmRldiQ"
    const[loaded]=useFonts({SpaceMono:require('../assets/fonts/SpaceMono-Regular.ttf')})
    useEffect(()=>{
      if(loaded){
        SplashScreen.hideAsync()
      }
    },[loaded])
    console.log(process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY)
  return (
    <ClerkProvider tokenCache={tokenCache}publishableKey={publishableKey}>
      <Slot />
    </ClerkProvider>
  )
}   