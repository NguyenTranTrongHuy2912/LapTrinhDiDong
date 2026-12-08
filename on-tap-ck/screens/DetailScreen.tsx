import { Button, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/type';
import { DRINKS } from '../data/DRINKS';
import { formatPrice } from '../components/DrinkCard';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '../store';
import { addToCart, removeFromCart } from '../store/cartSlice';


type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen = ({ route }: Props) => {
    const { id } = route.params;
    const drink = DRINKS.find((d) => d.id === id);

    const dispatch = useDispatch<AppDispatch>();
    const inCart = useSelector((state: RootState) =>
        state.cart.items.some((i) => i.id === id)
    );

    if (!drink) {
        return (
            <View style={styles.container}>
                <Text>Không tìm thấy đồ uống.</Text>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <Image source={{ uri: drink.image }} style={styles.image} />
            <Text style={styles.name}>{drink.name}</Text>
            <Text style={styles.line}>Danh mục: {drink.category}</Text>
            <Text style={styles.price}>{formatPrice(drink.price)}</Text>
            <Text style={styles.line}>⭐ {drink.rating.toFixed(1)}</Text>
            <Text style={styles.line}>
                {drink.isAvailable ? '✅ Còn hàng' : '❌ Hết hàng'}
            </Text>
            <Button
                title={inCart ? 'Xóa khỏi giỏ' : 'Thêm vào giỏ'}
                onPress={() => dispatch(inCart ? removeFromCart(drink.id) : addToCart(drink))}
            />
        </View>
    );
}   

export default DetailScreen

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    image: { width: '100%', aspectRatio: 1, borderRadius: 12, marginBottom: 16 },
    name: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
    price: { fontSize: 20, color: '#b45309', fontWeight: '600', marginBottom: 8 },
    line: { fontSize: 16, marginBottom: 6 },
});