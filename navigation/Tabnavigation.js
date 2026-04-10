import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import NavigationScreen from "../screens/NavigationScreen";
import AboutScreen from "../screens/AboutScreen";
import GalleryScreen from "../screens/GalleryScreen";
import ContactScreen from "../screens/ContactScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#111",
          borderTopColor: "#333"
        },
        tabBarActiveTintColor: "#d4af37",
        tabBarInactiveTintColor: "#aaa",
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") iconName = "home";
          else if (route.name === "About") iconName = "information-circle";
          else if (route.name === "Product") iconName = "shirt";
          else if (route.name === "Gallery") iconName = "images";
          else if (route.name === "Contact") iconName = "mail";

          return <Ionicons name={iconName} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="About" component={AboutScreen} />
      <Tab.Screen name="Product" component={NavigationScreen} />
      <Tab.Screen name="Gallery" component={GalleryScreen} />
      <Tab.Screen name="Contact" component={ContactScreen} />
    </Tab.Navigator>
  );
}