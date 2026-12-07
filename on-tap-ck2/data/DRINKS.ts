export type Drink = {
    id: string,
    name: string,
    category: string,
    price: number,
    rating: number,
    image: string,
    isAvailable: boolean;
}

export const DRINKS: Drink[] = [
    { id: '1', name: "Nuoc 1", category: "Loai 1", price: 25000, rating: 9.5, image: 'https://picsum.photos/id/681/600/400', isAvailable: true },
    { id: '2', name: "Nuoc 2", category: "Loai 1", price: 30000, rating: 4.5, image: 'https://picsum.photos/id/682/600/400', isAvailable: false },
    { id: '3', name: "Nuoc 3", category: "Loai 1", price: 35000, rating: 5.5, image: 'https://picsum.photos/id/683/600/400', isAvailable: true },
    { id: '4', name: "Nuoc 4", category: "Loai 2", price: 55000, rating: 9.5, image: 'https://picsum.photos/id/684/600/400', isAvailable: false },
    { id: '5', name: "Nuoc 5", category: "Loai 2", price: 45000, rating: 9.4, image: 'https://picsum.photos/id/685/600/400', isAvailable: true },
    { id: '6', name: "Nuoc 6", category: "Loai 2", price: 15000, rating: 9.1, image: 'https://picsum.photos/id/686/600/400', isAvailable: true },
    { id: '7', name: "Nuoc 7", category: "Loai 3", price: 35000, rating: 9.5, image: 'https://picsum.photos/id/687/600/400', isAvailable: false },
    { id: '8', name: "Nuoc 8", category: "Loai 3", price: 45000, rating: 8.3, image: 'https://picsum.photos/id/688/600/400', isAvailable: true },
    { id: '9', name: "Nuoc 9", category: "Loai 4", price: 20000, rating: 4.5, image: 'https://picsum.photos/id/689/600/400', isAvailable: true },
]

export const loadDrinks = (): Promise<Drink[]> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve(DRINKS), 800)
    })
}