import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { enableScreens } from 'react-native-screens';

import Splash from '../screens/Splash/Splash';
import StartScreen from '../screens/Start/StartScreen';
import SessionStatusScreen from '../screens/SessionStatus/SessionStatusScreen';
import PrescriptionReviewScreen from '../screens/PrescriptionReview/PrescriptionReviewScreen';
import OrderConfirmationScreen from '../screens/OrderConfirmation/OrderConfirmationScreen';
import PharmacySelectionScreen from '../screens/PharmacySelection/PharmacySelectionScreen';

export type RootStackParamList = {
  Splash: undefined;
  Start: undefined;
  SessionStatus: { sessionId?: string };
  PrescriptionReview: undefined;
  PharmacySelection: undefined;
  OrderConfirmation: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const Navigation = () => {
  enableScreens();

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Start" component={StartScreen} />
        <Stack.Screen
          name="SessionStatus"
          component={SessionStatusScreen}
          options={{ gestureEnabled: false }}
        />
        <Stack.Screen
          name="PrescriptionReview"
          component={PrescriptionReviewScreen}
        />
        <Stack.Screen
          name="PharmacySelection"
          component={PharmacySelectionScreen}
        />
        <Stack.Screen
          name="OrderConfirmation"
          component={OrderConfirmationScreen}
          options={{ gestureEnabled: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
