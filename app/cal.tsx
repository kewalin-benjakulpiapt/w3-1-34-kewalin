import { View, Text, Button, TextInput } from 'react-native'
import React, { useState } from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'


export default function Cal() {
  const router = useRouter()
  const [side, setSide] = useState(0)
  const [area, setArea] = useState(0)

  function CalArea() {
    var result = side * side
    setArea(result)
  }

  return (
    <SafeAreaView style={{ flex: 1, gap: 10, justifyContent: 'center', alignItems: 'center' , backgroundColor: '#CC99FF' }}>
      <View style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'white', width: '90%', height: '50%', gap: 20, borderRadius: 20 }}>

        <Text>คำนวณพื้นที่สี่เหลี่ยมจตุรัส</Text>
        <Text>ขนาดด้าน : {side}, พื้นที่สี่เหลี่ยมจตุรัส : {area}</Text>

        <TextInput
          style={{ borderWidth: 1, height: '10%', width: '60%', borderRadius:5 }}
          placeholder='กรอกขนาดของด้าน'
          onChangeText={(E) => setSide(Number(E))}
        />
        <View style={{gap:10, width:"70%"}}>
          <Button title='คำนวณ' onPress={() => CalArea()} color={"pink"}/>
          <Button title='work' onPress={() => router.navigate("/work")} />
          <Button title='กลับหน้าหลัก' onPress={() => router.navigate("/")} />

        </View>
      </View>


    </SafeAreaView>
  )

}