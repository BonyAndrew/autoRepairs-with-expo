import { Product } from "../models/Product";

const products: Product[] = [
	{ id: 1, nom: "Batterie AGM", categorie: "Batterie", marque: "Bosch", prix: 180, stock: 8, description: "Batterie haute performance" },
	{ id: 2, nom: "Kit Frein", categorie: "Frein", marque: "Brembo", prix: 250, stock: 5, description: "Kit complet" },
	{ id: 3, nom: "Turbo", categorie: "Turbo", marque: "Garrett", prix: 950, stock: 2, description: "Turbo neuf" },
	{ id: 4, nom: "Plaquettes de frein", categorie: "Frein", marque: "ATE", prix: 60, stock: 20, description: "Plaquettes avant" },
	{ id: 5, nom: "Disque frein", categorie: "Frein", marque: "Brembo", prix: 120, stock: 12, description: "Disque ventilé" },
	{ id: 6, nom: "Filtre à air", categorie: "Entretien", marque: "Mann", prix: 25, stock: 30, description: "Filtre haute performance" },
	{ id: 7, nom: "Bougie", categorie: "Allumage", marque: "NGK", prix: 12, stock: 60, description: "Bougie standard" },
	{ id: 8, nom: "Amortisseur avant", categorie: "Suspension", marque: "Monroe", prix: 140, stock: 10, description: "Amortisseur avant gauche" },
	{ id: 9, nom: "Alternateur", categorie: "Électrique", marque: "Valeo", prix: 320, stock: 4, description: "Alternateur 12V" },
	{ id: 10, nom: "Pompe à eau", categorie: "Refroidissement", marque: "Gates", prix: 95, stock: 7, description: "Pompe moteur" },
	{ id: 11, nom: "Courroie distribution", categorie: "Courroie", marque: "SKF", prix: 180, stock: 6, description: "Kit courroie et galets" },
	{ id: 12, nom: "Capteur ABS", categorie: "Électronique", marque: "Bosch", prix: 85, stock: 9, description: "Capteur roue" },
	{ id: 13, nom: "Radiateur", categorie: "Refroidissement", marque: "Nissens", prix: 260, stock: 3, description: "Radiateur complet" },
	{ id: 14, nom: "Pare-brise", categorie: "Carrosserie", marque: "Pilkington", prix: 220, stock: 2, description: "Pare-brise teinté" },
	{ id: 15, nom: "Batterie start-stop", categorie: "Batterie", marque: "Varta", prix: 240, stock: 5, description: "Batterie AGM start-stop" },
	{ id: 16, nom: "Injecteur", categorie: "Injection", marque: "Delphi", prix: 160, stock: 8, description: "Injecteur essence" },
	{ id: 17, nom: "Pompe à essence", categorie: "Carburant", marque: "Bosch", prix: 210, stock: 4, description: "Pompe module" },
	{ id: 18, nom: "Étrier frein", categorie: "Frein", marque: "TRW", prix: 130, stock: 6, description: "Étrier avant" },
	{ id: 19, nom: "Capot moteur", categorie: "Carrosserie", marque: "OEM", prix: 420, stock: 1, description: "Capot aluminium" },
	{ id: 20, nom: "Module ABS", categorie: "Électronique", marque: "Bosch", prix: 480, stock: 2, description: "Module ABS complet" },
];

export async function getProducts(){

return products;

}

export async function getProduct(id:number){

return products.find(

x=>x.id===id

);

}