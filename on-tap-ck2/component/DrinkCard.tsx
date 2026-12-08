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
    const isTile = layout === 'tile';
    const rating = `⭐${drink.rating.toFixed(1)}`;

    return (
        <TouchableOpacity style={[styles.card, isTile && styles.cardTile]} onPress={() => onSelect(drink.id)}>
            <Image
                source={{ uri: drink.image }}
                style={[styles.image, isTile && styles.imageTile]} />
            {isTile && <Text style={styles.badge}>{rating}</Text>}
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={isTile ? 1 : undefined}>{drink.name}</Text>
                {!isTile && <Text>{drink.category}</Text>}
                <Text>{formatPrice(drink.price)}</Text>
                <Text>{!isTile && rating}</Text>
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
    cardTile: {
        flexDirection: 'column',
        flex: 1
    },
    image: {
        width: 72,
        height: 72,
        borderRadius: 8
    },
    imageTile: {
        width: '100%',
        height: undefined,
        aspectRatio: 1
    },
    info: {
        flex: 1,
        marginLeft: 12
    },
    name: {
        fontSize: 16,
        fontWeight: '600'
    },
    badge: {
        position: 'absolute',
        top: 14,
        left: 14,
        backgroundColor: 'rgba(0,0,0,.65)',
        color: '#fff',
        paddingHorizontal: 6,
        borderRadius: 10
    },
})