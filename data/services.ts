export type Service = {
    id: string;
    name: string;
    description: string;
    duration: number;
    prices: {
        car: number;
        suvTruck: number;
        xlTruckVan: number;
    };
};

export const services: Service[] = [
    {
        id: "basic-exterior",
        name: "Basic Exterior Wash",
        description: "Exterior wash and cleaning to remove dirt, grime, and everyday buildup",
        duration: 30,
        prices: {
            car: 25,
            suvTruck: 35,
            xlTruckVan: 45,
        },
    },
    {
        id: "hand-wash-wax",
        name: "Hand Wash & Spray Wax",
        description: "Hand wash service with spray wax protection for added shine and protection",
        duration: 60,
        prices: {
            car: 50,
            suvTruck: 60,
            xlTruckVan: 70,
        },
    },
    {
        id: "basic-interior",
        name: "Basic Interior Detail",
        description: "Interior cleaning and refresh to remove dust, dirt, and everyday messes",
        duration: 45,
        prices: {
            car: 50,
            suvTruck: 60,
            xlTruckVan: 70,
        }
    },
    {
        id: "full-interior",
        name: "Full Interior Detail",
        description: "Deep interior cleaning focused on restoring your vehicle's comfort and appearance",
        duration: 120,
        prices: {
            car: 110,
            suvTruck: 130,
            xlTruckVan: 150,
        },
    },
    {
        id: "full-detail",
        name: "Full Detail (Interior & Exterior)",
        description: "Complete vehicle refresh including interior cleaning and exterior detailing",
        duration: 190,
        prices: {
            car: 160,
            suvTruck: 190,
            xlTruckVan: 220,
        },
    },
    {
        id: "premium-detail",
        name: "Premium Detail",
        description: "Deep cleaning service with enhanced care and paint protection for a showroom finish",
        duration: 240,
        prices: {
            car: 240,
            suvTruck: 270,
            xlTruckVan: 300,
        },
    },
];
