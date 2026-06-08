import { Car } from "../models/Car";

const cars: Car[] = [
    { id: 1, marque: "BMW", modele: "X5", annee: 2022, prix: 55000, kilometrage: 15000, carburant: "Diesel", image: "" },
    { id: 2, marque: "Mercedes", modele: "GLC", annee: 2023, prix: 62000, kilometrage: 8000, carburant: "Essence", image: "" },
    { id: 3, marque: "Audi", modele: "Q5", annee: 2021, prix: 47000, kilometrage: 22000, carburant: "Diesel", image: "" },
    { id: 4, marque: "Renault", modele: "Clio", annee: 2020, prix: 18000, kilometrage: 32000, carburant: "Essence", image: "" },
    { id: 5, marque: "Peugeot", modele: "308", annee: 2022, prix: 23000, kilometrage: 14500, carburant: "Essence", image: "" },
    { id: 6, marque: "Tesla", modele: "Model 3", annee: 2024, prix: 55000, kilometrage: 5000, carburant: "Électrique", image: "" },
    { id: 7, marque: "Toyota", modele: "Corolla", annee: 2021, prix: 21000, kilometrage: 28000, carburant: "Hybride", image: "" },
    { id: 8, marque: "Hyundai", modele: "Tucson", annee: 2023, prix: 32000, kilometrage: 12000, carburant: "Diesel", image: "" },
    { id: 9, marque: "Kia", modele: "Sportage", annee: 2022, prix: 31000, kilometrage: 17000, carburant: "Essence", image: "" },
    { id: 10, marque: "Ford", modele: "Mustang", annee: 2023, prix: 65000, kilometrage: 9000, carburant: "Essence", image: "" },
    { id: 11, marque: "Volkswagen", modele: "Golf", annee: 2021, prix: 22000, kilometrage: 26000, carburant: "Diesel", image: "" },
    { id: 12, marque: "Nissan", modele: "Leaf", annee: 2022, prix: 28000, kilometrage: 11000, carburant: "Électrique", image: "" },
    { id: 13, marque: "Honda", modele: "Civic", annee: 2021, prix: 20500, kilometrage: 21000, carburant: "Essence", image: "" },
    { id: 14, marque: "Mazda", modele: "CX-5", annee: 2022, prix: 34000, kilometrage: 16000, carburant: "Essence", image: "" },
    { id: 15, marque: "Volvo", modele: "XC60", annee: 2023, prix: 57000, kilometrage: 7000, carburant: "Hybride", image: "" },
    { id: 16, marque: "Opel", modele: "Astra", annee: 2020, prix: 17000, kilometrage: 30000, carburant: "Essence", image: "" },
    { id: 17, marque: "Seat", modele: "Leon", annee: 2022, prix: 22500, kilometrage: 15000, carburant: "Essence", image: "" },
    { id: 18, marque: "Fiat", modele: "500", annee: 2021, prix: 17000, kilometrage: 12000, carburant: "Essence", image: "" },
    { id: 19, marque: "Suzuki", modele: "Vitara", annee: 2023, prix: 26000, kilometrage: 10000, carburant: "Diesel", image: "" },
    { id: 20, marque: "Citroën", modele: "C4", annee: 2022, prix: 24000, kilometrage: 18000, carburant: "Hybride", image: "" },
];

export async function getCars() {
    return cars;
}

export async function getCar(id: number) {
    return cars.find((c) => c.id === id);
}
