import {
View,
Text,
TextInput,
Button
}
from "react-native";

export default function AddCarScreen(){

return(

<View>

<Text>

Ajouter une voiture

</Text>

<TextInput

placeholder="Marque"

/>

<TextInput

placeholder="Modèle"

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