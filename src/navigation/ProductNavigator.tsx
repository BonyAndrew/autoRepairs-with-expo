import { createNativeStackNavigator }
from "@react-navigation/native-stack";

import { ProductStackParamList }
from "../types/navigation";

import ProductsScreen
from "../screens/Products/ProductScreen";

import ProductDetailsScreen
from "../screens/Products/ProductDetailScreen";

import AddProductScreen
from "../screens/Products/AddProductScreen";

import EditProductScreen
from "../screens/Products/EditProductScreen";

const Stack=
createNativeStackNavigator<ProductStackParamList>();

export default function ProductNavigator(){

return(

<Stack.Navigator screenOptions={{ headerShown: false }}>

<Stack.Screen
name="ProductsList"
component={ProductsScreen}
options={{
  title: 'Produits'
}}
/>

<Stack.Screen
name="ProductDetails"
component={ProductDetailsScreen}
/>

<Stack.Screen
name="AddProduct"
component={AddProductScreen}
/>

<Stack.Screen
name="EditProduct"
component={EditProductScreen}
/>

</Stack.Navigator>

);

}