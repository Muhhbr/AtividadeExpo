import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ProductScreen from './ProductScreen';
import MoreScreen from './MoreScreen';
import CartScreen from './Cart';

const Stack = createNativeStackNavigator();

export default function NavigationScreen(){
  return(
      <Stack.Navigator initialRouteName = "Produtos">

        <Stack.Screen  
          name="Produtos"
          options={{
            headerStyle: {
            backgroundColor: "#111",
            },
            headerTintColor: "#d4af37",
            headerTitleAlign: "center",}}
          component={ProductScreen}
        />

        <Stack.Screen 
          name="MoreProduct"
          options={{
            title:"Voltar",
            headerStyle: {
            backgroundColor: "#111",
            },
            headerTintColor: "#d4af37",}}
          component={MoreScreen}
        />

        <Stack.Screen  
          name="Carrinho"
          options={{
            headerStyle: {
            backgroundColor: "#111",
            },
            headerTintColor: "#d4af37",
            headerTitleAlign: "center",}}
          component={CartScreen}
        />
        
      </Stack.Navigator>
  )
}