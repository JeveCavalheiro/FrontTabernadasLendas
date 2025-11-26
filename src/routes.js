import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Login from "./screens/login/login.jsx";
import Menu from "./screens/menu/menu.jsx";
import Cardapio from "./screens/cardapio/cardapio.jsx";
import Copa from "./screens/copa/copa.jsx";
import Cozinha from "./screens/cozinha/cozinha.jsx";
import Cadastro from "./screens/cadastro/cadastro.jsx";

const Stack = createNativeStackNavigator();

function Routes() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" component={Login} />
        <Stack.Screen name="cadastro" component={Cadastro} />
        <Stack.Screen name="menu" component={Menu} />
        <Stack.Screen name="cardapio" component={Cardapio} />
        <Stack.Screen name="copa" component={Copa} />
        <Stack.Screen name="cozinha" component={Cozinha} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default Routes;
