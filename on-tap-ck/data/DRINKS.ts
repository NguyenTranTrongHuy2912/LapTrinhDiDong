export type Drink = {
    id: string;
    name: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    isAvailable: boolean;
};

export const DRINKS: Drink[] = [
    { id: '1', name: 'Cà phê đen', category: 'Cà phê', price: 20000, rating: 8.5, image: 'https://picsum.photos/seed/cafe1/300/300', isAvailable: true },
    { id: '2', name: 'Cà phê sữa', category: 'Cà phê', price: 25000, rating: 9.0, image: 'https://picsum.photos/seed/cafe2/300/300', isAvailable: true },
    { id: '3', name: 'Bạc xỉu', category: 'Cà phê', price: 29000, rating: 8.8, image: 'https://picsum.photos/seed/cafe3/300/300', isAvailable: true },
    { id: '4', name: 'Trà đào', category: 'Trà', price: 35000, rating: 8.2, image: 'https://picsum.photos/seed/cafe4/300/300', isAvailable: true },
    { id: '5', name: 'Trà vải', category: 'Trà', price: 35000, rating: 7.9, image: 'https://picsum.photos/seed/cafe5/300/300', isAvailable: false },
    { id: '6', name: 'Trà sữa trân châu', category: 'Trà sữa', price: 39000, rating: 9.2, image: 'https://picsum.photos/seed/cafe6/300/300', isAvailable: true },
    { id: '7', name: 'Sinh tố bơ', category: 'Sinh tố', price: 42000, rating: 8.6, image: 'https://picsum.photos/seed/cafe7/300/300', isAvailable: true },
    { id: '8', name: 'Nước cam', category: 'Nước ép', price: 30000, rating: 7.5, image: 'https://picsum.photos/seed/cafe8/300/300', isAvailable: false },
    { id: '9', name: 'Matcha latte', category: 'Trà sữa', price: 45000, rating: 9.4, image: 'https://picsum.photos/seed/cafe9/300/300', isAvailable: true },
];

export const loadDrinks = (): Promise<Drink[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(DRINKS), 800);
    });
}