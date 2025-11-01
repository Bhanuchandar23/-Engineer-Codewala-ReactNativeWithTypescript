import { View, Text } from 'react-native'
import React, { FunctionComponent, JSX, ReactElement } from 'react'
type Props = {
    name:string,
    email:string,
    place:string,   
}





const FunctionComp:FunctionComponent<Props> = ({name,email,place}: Props):ReactElement => {
  return (
    <View>
      <Text>My name Is + {name} + I am living :{place}+ My email is :{email}</Text>
    </View>
  )
}

export default FunctionComp;