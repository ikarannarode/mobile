// import { useState,useEffect} from "react"
// import {useUser} from "@clerk/clerk-expo"
// import {useDispatch, useSelector} from "react-redux"

// export default function ProfileScreen(){
//     const {user}=useUser()
//     const [firstName,setFirstName]=useState(user?.firstName || "")
//     const [lastName,setLastName]=useState(user?.lastName || "")
//     const [loading,setLoading]=useState(false)
//     const dispatch=useDispatch()
//     const {profile}=useSelector((state:any)=>state.profile)
//     const [form,setForm]=useState(profile)
//     useEffect(()=>{
//         if(user.primaryEmailAddress.emailAddress){
//             setForm({
//                 ...form,
//                 email:user.primaryEmailAddress.emailAddress
//             })
//         }
//     },[user])
//     return(
//         <View></verificationiew>
//     )
//     }
   

