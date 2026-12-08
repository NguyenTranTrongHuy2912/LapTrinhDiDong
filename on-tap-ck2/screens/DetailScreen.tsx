import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/type';
import { DRINKS } from '../data/DRINKS';
import { formatPrice } from '../component/DrinkCard';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen = ({ route }: Props) => {
    const { id } = route.params;
    const drink = DRINKS.find((d) => d.id === id)

    if (!drink) {
        return (
            <View style={styles.container}>
                <Text>Không tìm thấy đồ uống</Text>
            </View>

        )
    }
    return (
        <View style={styles.container}>
            <Image source={{ uri: drink.image }} style={styles.image} />
            <Text>{drink.name}</Text>
            <Text>Danh mục: {drink.category}</Text>
            <Text>{formatPrice(drink.price)}</Text>
            <Text>⭐ {drink.rating.toFixed(1)}</Text>
            <Text>
                {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
            </Text>
        </View>
    )
}

export default DetailScreen

const styles = StyleSheet.create({
    container: {
        flex: 1, 
        padding: 16,
    },
    image: {
        width: '100%', 
        aspectRatio: 1, 
        borderRadius: 12, 
        marginBottom: 16
    }
})