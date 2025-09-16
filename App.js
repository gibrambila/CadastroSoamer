import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {NavigationContainer} from "@react-navigation/native";
import {createStackNavigator} from "@react-navigation/stack";
import TelaCadastro from "./Screens/TelaCadastro";


const Stack = createStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator id={"aa"}>
          <Stack.Screen options={{headerShown: false}}
                        name={"Home"}
                        component={TelaCadastro}/>
        </Stack.Navigator>
      </NavigationContainer>
  );
}



