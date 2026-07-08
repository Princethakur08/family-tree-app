import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DashboardScreen from '../screens/Dashboard';
import FamilyTreeScreen from '../screens/FamilyTree/FamilyTreeScreen';
import MemberDetailsScreen from '../screens/MemberDetails/MemberDetailsScreen';
import AddMemberScreen from '../screens/AddMember/AddMemberScreen';
import { ROUTES } from '../constants/routes';
import SplashScreen from '../screens/Splash';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
     <Stack.Navigator
  initialRouteName={ROUTES.SPLASH}
  screenOptions={{
    headerShown: false,
  }}
>

  <Stack.Screen
    name={ROUTES.SPLASH}
    component={SplashScreen}
  />

  <Stack.Screen
    name={ROUTES.DASHBOARD}
    component={DashboardScreen}
  />


        <Stack.Screen
          name={ROUTES.FAMILY_TREE}
          component={FamilyTreeScreen}
        />

        <Stack.Screen
          name={ROUTES.MEMBER_DETAILS}
          component={MemberDetailsScreen}
        />

        <Stack.Screen
          name={ROUTES.ADD_MEMBER}
          component={AddMemberScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;