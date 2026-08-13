export type Vehicle = {
    id: string;
    name: string;
    priceCategory: "car" | "suvTruck" | "xlTruckVan";
};

export const vehicles: Vehicle[] = [
    {
        id: "car",
        name: "Car",
        priceCategory: "car",
    },
    {
        id: "suv-truck",
        name: "SUV / Truck",
        priceCategory: "suvTruck",
    },
    {
        id: "xl-truck-van",
        name: "XL Truck / Van",
        priceCategory: "xlTruckVan",
    },
];