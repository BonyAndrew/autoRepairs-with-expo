import {

View,

Text,

TextInput,

Button

}

from "react-native";

export default function AddProductScreen(){

return(

<View>

<Text>

Ajouter un produit

</Text>

<TextInput

placeholder="Nom"

/>

<TextInput

placeholder="Marque"

/>

<TextInput

placeholder="Prix"

/>

<Button

title="Ajouter"

onPress={()=>{}}

/>

</View>

);

}