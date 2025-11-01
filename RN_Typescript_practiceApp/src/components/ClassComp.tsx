import { Text, View } from 'react-native';
import React, { Component } from 'react';

interface MyProps {
    name: string;
    email: string;
    number: number;
}
interface MyState {
    count: number;
}



export default class ClassComp extends Component<MyProps, MyState> {
   render() {
    return (
      <View>
        <Text>{this.props.name}+" "+ {this.props.email}+" "+{this.props.number}</Text>
      </View>
    )
  }
}