import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Cardapio from "./screens/cardapio/cardapio.jsx"

const Stack = createNativeStackNavigator();

function RoutesAuth() {
    return <NavigationContainer>

        <Stack.Navigator>

            <Stack.Screen name="cardapio" component={Cardapio} options={{
                headerShown: false
            }} />

        </Stack.Navigator>

    </NavigationContainer>
}

export default RoutesAuth;