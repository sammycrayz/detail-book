export type Addon = {
    id: string;
    name: string;
    description: string;
    price: 
    | number
    | {
        min: number;
        max: number;
    };
};

export const addons: Addon[] = [
    {
        id: "engine-bay-detail",
        name: "Engine Bay Detail",
        description: "Professional cleaning of your engine compartment to remove dirt and buildup",
        price: 30,
    },
    {
        id: "spray-wax",
        name: "Spray Wax",
        description: "Adds extra shine and a layer of protection to your vehicle's exterior",
        price: 20,
    },    
    {
        id: "odor-removal",
        name: "Odor Removal",
        description: "Helps eliminate unwanted odors and freshens your vehicle's interior",
        price: 50,
        
    },
    {
        id: "leather-conditioning",
        name: "Leather Conditioning",
        description: "Cleans and conditions leather surfaces to help maintain their appearance",
        price: 30,
    },
    {
        id: "pet-hair-removal",
        name: "Pet Hair Removal",
        description: "Removes embedded pet hair from your vehicle's interior surfaces",
        price: {
            min: 25,
            max: 50,
        },
    },
];