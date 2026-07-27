import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator from './TabNavigator';
import AnnouncementsScreen from '../screens/AnnouncementsScreen';
import AboutScreen from '../screens/AboutScreen';
import HelpScreen from '../screens/HelpScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator initialRouteName="Dashboard">
      <Drawer.Screen
        name="Dashboard"
        component={TabNavigator}
        options={{ headerShown: false, title: 'Dashboard' }}
      />
      <Drawer.Screen name="Announcements" component={AnnouncementsScreen} options={{ title: 'Announcements' }} />
      <Drawer.Screen name="About" component={AboutScreen} options={{ title: 'About' }} />
      <Drawer.Screen name="HelpSupport" component={HelpScreen} options={{ title: 'Help & Support' }} />
    </Drawer.Navigator>
  );
}
