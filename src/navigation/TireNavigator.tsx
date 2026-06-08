import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import { TireStackParamList }
from "../types/navigation";

import TiresScreen
from "../screens/Tires/TiresScreen";

import TireDetailsScreen
from "../screens/Tires/TiresDetailsScreen";

import AddTireScreen
from "../screens/Tires/AddTiresScreen";

import EditTireScreen
from "../screens/Tires/EditTiresScreen";

const Stack=
createNativeStackNavigator<TireStackParamList>();

export default function TireNavigator(){

return(

<Stack.Navigator>

<Stack.Screen
name="Tires"
component={TiresScreen}
/>

<Stack.Screen
name="TireDetails"
component={TireDetailsScreen}
/>

<Stack.Screen
name="AddTire"
component={AddTireScreen}
/>

<Stack.Screen
name="EditTire"
component={EditTireScreen}
/>

</Stack.Navigator>

);

}