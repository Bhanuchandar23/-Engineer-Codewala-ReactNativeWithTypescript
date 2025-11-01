import { View, Text } from 'react-native'
import React from 'react'

import ClassComp from '../components/ClassComp'
import FunctionComp from '../components/FunctionComp'

const TypescriptComp = () => {
  return (
    <View>
      <Text>TypescriptComp</Text>
      <ClassComp name='John Doe' email='bhanuchanadar@gmail.com' number={955335600}/>
        <FunctionComp name='sekhar' email ="bhanuchandar8991@gmail.com"  place="Benguluru"/>
    </View>
  )
}

export default TypescriptComp
