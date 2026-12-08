import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

export type Drink = {
    id: string,
    name: string,
    category: string,
    price: number,
    rating: number,
    image: string,
    isAvailable: boolean;
}

export type DrinkCardProps = {
    drink: Drink,
    layout?: 'row' | 'tile',
    onSelect: (id: string) => void
}

export const formatPrice = (price: number) =>
    new Intl.NumberFormat('vi-VN').format(price) + 'đ';

const DrinkCard = ({ drink, layout = 'row', onSelect }: DrinkCardProps) => {
    return (
        <TouchableOpacity onPress={() => onSelect(drink.id)} style={styles.card}>
            <Image source={{ uri: drink.image }} style={styles.image} />
            <View>
                <Text>{drink.name}</Text>
                <Text>{drink.category}</Text>
                <Text>{formatPrice(drink.price)}</Text>
                <Text>⭐{drink.rating.toFixed(1)}</Text>
                <Text>{drink.isAvailable ? '✅' : '❌'}</Text>
            </View>
        </TouchableOpacity>
    )
}

export default React.memo(DrinkCard)

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        padding: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#eee',
        borderRadius: 10,
        gap: 15
    },

    image: {
        width: 72,
        height: 72,
        borderRadius: 8
    }
})