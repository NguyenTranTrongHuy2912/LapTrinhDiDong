import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { selectCartTotal } from '../store/cartSlice';
import { formatPrice } from '../components/DrinkCard';

const CartScreen = () => {
    const items = useSelector((state: RootState) => state.cart.items);
    const total = useSelector(selectCartTotal);

    return (
        <View style={styles.container}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.row}>
                        <Text style={styles.name}>{item.name}</Text>
                        <Text style={styles.price}>{formatPrice(item.price)}</Text>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.empty}>Giỏ hàng trống.</Text>}
            />
            <Text style={styles.total}>Tổng: {formatPrice(total)}</Text>
        </View>
    )
}

export default CartScreen

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: '#fff' },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    name: { fontSize: 16 },
    price: { fontSize: 16, color: '#b45309', fontWeight: '600' },
    empty: { textAlign: 'center', marginTop: 24, color: '#666' },
    total: { fontSize: 20, fontWeight: 'bold', textAlign: 'right', marginTop: 12 },
});