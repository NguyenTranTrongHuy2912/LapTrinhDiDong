import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';

export type Drink = {
    id: string;
    name: string;
    category: string;
    price: number;
    rating: number;
    image: string;
    isAvailable: boolean;
}

export type DrinkCardProps = {
    drink: Drink;
    layout?: 'row' | 'tile';
    onSelect: (id: string) => void;
}

export const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + 'đ';

function DrinkCard({ drink, layout = 'row', onSelect }: DrinkCardProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={() => onSelect(drink.id)}>
            <Image source={{ uri: drink.image }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{drink.name}</Text>
                <Text style={styles.category}>{drink.category}</Text>
                <Text style={styles.price}>{formatPrice(drink.price)}</Text>
                <View style={styles.row}>
                    <Text>⭐ {drink.rating.toFixed(1)}</Text>
                    <Text style={styles.status}>{drink.isAvailable ? '✅' : '❌'}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

export default React.memo(DrinkCard);

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        padding: 8,
        marginBottom: 8,
        backgroundColor: '#fafafa',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#eee',
    },
    image: { width: 72, height: 72, borderRadius: 8 },
    info: { flex: 1, marginLeft: 12, justifyContent: 'center' },
    name: { fontSize: 16, fontWeight: '600' },
    category: { color: '#666', marginTop: 2 },
    price: { marginTop: 2, color: '#b45309', fontWeight: '600' },
    row: { flexDirection: 'row', marginTop: 4 },
    status: { marginLeft: 12 },
});