import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#1E3A8A" />
      <AppNavigator />
    </SafeAreaProvider>
  );
};

export default App;


// import React from 'react';
// import { View, Text } from 'react-native';

// export default function App() {
//   return (
//     <View
//       style={{
//         flex: 1,
//         justifyContent: 'center',
//         alignItems: 'center',
//       }}
//     >
//       <Text>FamilyTree App Working</Text>
//     </View>
//   );
// }