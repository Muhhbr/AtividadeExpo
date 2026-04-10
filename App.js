import { NavigationContainer } from "@react-navigation/native";
import TabNavigator from "./navigation/Tabnavigation";
import Header from "./components/Header"

export default function App() {
  return (
      <NavigationContainer>
        <Header />
        <TabNavigator />
      </NavigationContainer>
  );
}