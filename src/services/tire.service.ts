import { Tire } from "../models/Tire";

const tires: Tire[] = [
    { id: 1, marque: "Michelin", largeur: 205, hauteur: 55, diametre: 16, saison: "Été", prix: 120, stock: 10 },
    { id: 2, marque: "Continental", largeur: 225, hauteur: 45, diametre: 17, saison: "Hiver", prix: 150, stock: 5 },
    { id: 3, marque: "Pirelli", largeur: 195, hauteur: 65, diametre: 15, saison: "4 saisons", prix: 110, stock: 8 },
    { id: 4, marque: "Bridgestone", largeur: 215, hauteur: 50, diametre: 17, saison: "Été", prix: 135, stock: 12 },
    { id: 5, marque: "Goodyear", largeur: 235, hauteur: 50, diametre: 18, saison: "Hiver", prix: 165, stock: 6 },
    { id: 6, marque: "Nokian", largeur: 205, hauteur: 55, diametre: 16, saison: "Hiver", prix: 140, stock: 9 },
    { id: 7, marque: "Yokohama", largeur: 225, hauteur: 60, diametre: 17, saison: "4 saisons", prix: 128, stock: 11 },
    { id: 8, marque: "Dunlop", largeur: 245, hauteur: 45, diametre: 18, saison: "Été", prix: 155, stock: 7 },
    { id: 9, marque: "Hankook", largeur: 215, hauteur: 55, diametre: 17, saison: "4 saisons", prix: 118, stock: 14 },
    { id: 10, marque: "Falken", largeur: 245, hauteur: 40, diametre: 18, saison: "Été", prix: 142, stock: 10 },
    { id: 11, marque: "Kumho", largeur: 195, hauteur: 60, diametre: 15, saison: "4 saisons", prix: 99, stock: 16 },
    { id: 12, marque: "BFGoodrich", largeur: 225, hauteur: 55, diametre: 17, saison: "Été", prix: 145, stock: 8 },
    { id: 13, marque: "General Tire", largeur: 215, hauteur: 55, diametre: 16, saison: "Hiver", prix: 130, stock: 10 },
    { id: 14, marque: "Pirelli", largeur: 245, hauteur: 45, diametre: 18, saison: "Hiver", prix: 170, stock: 4 },
    { id: 15, marque: "Vredestein", largeur: 205, hauteur: 50, diametre: 17, saison: "4 saisons", prix: 125, stock: 9 },
    { id: 16, marque: "Michelin", largeur: 225, hauteur: 40, diametre: 18, saison: "Été", prix: 180, stock: 3 },
    { id: 17, marque: "Continental", largeur: 215, hauteur: 60, diametre: 16, saison: "4 saisons", prix: 132, stock: 12 },
    { id: 18, marque: "Bridgestone", largeur: 255, hauteur: 35, diametre: 19, saison: "Été", prix: 210, stock: 2 },
    { id: 19, marque: "Goodyear", largeur: 235, hauteur: 55, diametre: 17, saison: "4 saisons", prix: 148, stock: 7 },
    { id: 20, marque: "Nokian", largeur: 195, hauteur: 55, diametre: 16, saison: "Hiver", prix: 138, stock: 5 },
];

export async function getTires() {
    return tires;
}

export async function getTire(id: number) {
    return tires.find((x) => x.id === id);
}
