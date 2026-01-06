import { View, Text, Button, TextInput } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function Cal() {
  const router = useRouter()
  const [km, setKM] = useState(0)
  const [m, setM] = useState(0)

  function CalArea() {
    var result = km * 1000
    setM(result)
  }

  return (
    <SafeAreaView style={{ flex: 1, gap: 10, justifyContent: 'center', alignItems: 'center' , backgroundColor: '#CC99FF' }}>
      <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', width: '90%', height: '50%', gap: 20, borderRadius: 20 }}>

        <Text>กิโลเมตรเป็นเมตร</Text>
        <Text>กิโลเมตร : {km}, เมตร : {m}</Text>

        <TextInput
          style={{ borderWidth: 1, height: '10%' , width: '60%', borderRadius:5 }}
          placeholder='กรอกขนาดของด้าน'
          onChangeText={(E) => setKM(Number(E))}
        />
        <View style={{gap:10, width:"70%"}}>
          <Button title='คำนวณ' onPress={() => CalArea()} color={"pink"}/>
          <Button title='cal' onPress={() => router.navigate("/cal")} />
          <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} />

        </View>
      </View>


    </SafeAreaView>
  )

}