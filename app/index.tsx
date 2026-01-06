import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {
  const router = useRouter ()
    return (
    
    <SafeAreaView style={{flex:1 , gap:10 ,justifyContent:"center",backgroundColor:"#CC99FF", padding:20}}>
      <View style={{justifyContent:"center" , alignItems:"center" , backgroundColor:"white",gap:10,width:"100%",height:"40%", borderRadius:20}}>
      <Text style={{fontSize:30}}>Cal</Text>
      <Button title='คำนวณพื้นที่สี่เหลี่ยม' onPress={()=> router.navigate("/cal")}/>
      <Text style={{fontSize:30}}>Work</Text>
      <Button title='work' onPress={() => router.navigate("/work")} />
      </View>
    </SafeAreaView>
  )
}