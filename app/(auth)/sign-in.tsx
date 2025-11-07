import { useSignIn } from "@clerk/clerk-expo"
import { Link, useRouter } from "expo-router"
import { useState } from "react"
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"
import FlashMessage, { showMessage } from "react-native-flash-message"

export default function SignInScreen(){
    const {isLoaded,signIn,setActive}=useSignIn() 
    const router = useRouter()
    const[emailAddress,setEmailAddress]=useState(" ")
    const[password,setPassword]=useState(" ")
    const[loading,setLoading]=useState(false)
     
    //handles signIn on press 

    const onSignInPress=async()=>{
        if(!isLoaded){
            return 
        }
        console.log(emailAddress ,password)
        if(!emailAddress || !password){
            showMessage({
                message:"Missing Fields",
                description: "Please enter both email and password",
                type:"danger",
            })
            return
        } 

         setLoading(true) 

         try {
            const signInAttempt=await signIn.create({identifier:emailAddress,password})
            if(signInAttempt.status=="complete"){
                await setActive({session:signInAttempt.createdSessionId})
                showMessage({
                message:"Welcome Back!",
                description:"Signed In Successfully",
                type:"success",
            })  
            router.push("/") 
            }else{
                showMessage({
                message:"Additional steps required",
                description:"Please follow the instructions to continue",
                type:"info",
            })
            console.error(JSON.stringify(signInAttempt,null,2))
        }
            
         } catch (error:any) {
            showMessage({
                message:"SigIn Failed",
                description:error.errors?.[0]?.message || "something went wrong",
                type:"danger",
            })
            console.error(JSON.stringify(error,null,2))
         }
         finally{setLoading(false)}    
    } 

    
    

   
    //redirect user to the next screen
    return(
        <KeyboardAvoidingView style={{flex:1}}behavior={Platform.OS==="ios"?"padding":undefined}>
        <ScrollView contentContainerStyle={styles.container}keyboardShouldPersistTaps="handled">
            <Text style={styles.headings}>Sign In</Text>
            <TextInput autoCapitalize="none" value={emailAddress} placeholder="enter email" placeholderTextColor="#999" 
             style={styles.input} keyboardType="email-address" onChangeText={setEmailAddress}/>

               <TextInput autoCapitalize="none" value={password} placeholder="enter password" placeholderTextColor="#999" 
             style={styles.input} onChangeText={setPassword}/>

               <TouchableOpacity style={[styles.button,loading && {backgroundColor:"#999"}]} onPress={onSignInPress} disabled={loading}>
                <Text style={styles.buttonText}>{loading?"Signing In....":"Sign In"}</Text>
                </TouchableOpacity>
                <View style={styles.footer}> 
                    <Text style={{color:"#555"}}>don't have an account</Text>
                    <Link href="/sign-up" style={styles.link}>
                    <Text style={styles.linkText}>Sign Up</Text>
                    </Link>
                </View>
                <FlashMessage position="top" />

        </ScrollView>
        </KeyboardAvoidingView>
    )

}

const styles=StyleSheet.create({
    container:{
        flex:1,
        justifyContent:"center",
        padding:20,
        backgroundColor:"#f9fafb",
    },
    headings:{
        fontSize:28,
        fontWeight:"bold",
        marginBottom:30,
        textAlign:"center",
        color:"#333",
    },
    input:{
        width:"100%",
        padding:15,
        borderColor:"#ccc",
        borderRadius:10,
        marginBottom:15,
        backgroundColor:"#fff",
        fontSize:16,
    },
    button:{
        backgroundColor:"black",
        padding:15,
        borderRadius:10,
        alignItems:"center",
        width:"100%",
        marginTop:5,
    },
    buttonText:{
        color:"#fff",
        fontSize:16,
        fontWeight:"bold",
    },
    footer:{
        flexDirection:"row",
        justifyContent:"center",
        marginTop:15,
    },
    link:{
        marginLeft:5,

    },
    linkText:{
        color:"blue",
        fontWeight:"bold",
    },



})
