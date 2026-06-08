import {

View,

Text,

TextInput,

Button

}

from "react-native";

export default function AddTireScreen(){

return(

<View>

<Text>

Ajouter un pneu

</Text>

<TextInput

placeholder="Marque"

/>

<TextInput

placeholder="Largeur"

/>

<TextInput

placeholder="Hauteur"

/>

<Button

title="Ajouter"

onPress={()=>{}}

/>

</View>

);

}