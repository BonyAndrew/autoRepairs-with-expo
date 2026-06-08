// Auth

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// Main stack

export type MainStackParamList = {
  Menu: undefined;
  Home: undefined;
  Cars: undefined;
  Tires: undefined;
  Products: undefined;
  Repairs: undefined;
  Quotes: undefined;
  Profile: undefined;
  Login: undefined;
  Register: undefined;
};

// Cars

export type CarStackParamList = {
  Cars: undefined;

  CarDetails: {
    carId: number;
  };

  AddCar: undefined;

  EditCar: {
    carId: number;
  };
};

// Tires

export type TireStackParamList = {
  Tires: undefined;

  TireDetails: {
    tireId: number;
  };

  AddTire: undefined;

  EditTire: {
    tireId: number;
  };
};

// Products

export type ProductStackParamList = {
  ProductsList: undefined;

  ProductDetails: {
    productId: number;
  };

  AddProduct: undefined;

  EditProduct: {
    productId: number;
  };
};

// Repairs

export type RepairStackParamList = {
  Repairs: undefined;
};

// Quotes

export type QuoteStackParamList = {
  Quotes: undefined;
};

// Profile

export type ProfileStackParamList = {
  Profile: undefined;
};