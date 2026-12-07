import { ActivityIndicator, Button, FlatList, Image, RefreshControl, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { loadDrinks } from '../data/DRINKS';
import DrinkCard, { Drink } from '../components/DrinkCard';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/type';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/cartSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// const HomeScreen = () => {
const HomeScreen = ({ navigation }: Props) => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);

    const [selectedName, setSelectedName] = useState("");

    const [isTile, setIsTile] = useState(false);

    const [refreshing, setRefreshing] = useState(false);

    const [keyword, setKeyword] = useState('');

    const cartCount = useSelector(selectCartCount);

    /* Cau 1
    useEffect(() => {
        loadDrinks().then((data) => {
            setDrinks(data);
            setLoading(false);
        })
    }, [])
    */

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        setDrinks(await loadDrinks());
        setRefreshing(false);
    }, []);

    useEffect(() => {
        loadDrinks().then((data) => {
            setDrinks(data);
            setLoading(false);
        });
    }, []);

    // const handleSelect = useCallback(
    //     (id: string) => {
    //         const found = drinks.find((d) => d.id === id);
    //         if (found) setSelectedName(found.name);
    //     },
    //     [drinks]
    // );

    const handleSelect = useCallback(
        (id: string) => {
            const found = drinks.find((d) => d.id === id);
            if (found) setSelectedName(found.name);
            navigation.navigate('Detail', { id });
        },
        [drinks, navigation]
    );

    const numColumns = isTile ? 2 : 1;

    // const data: (Drink | null)[] = isTile && drinks.length % 2 ? [...drinks, null] : drinks;

    //Cau 7
    const filtered = drinks.filter((d) =>
        d.name.toLowerCase().includes(keyword.trim().toLowerCase())
    );

    const data: (Drink | null)[] = isTile && filtered.length % 2 ? [...filtered, null] : filtered;

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Cafe Menu</Text>
                    <Button title={`Giỏ hàng (${cartCount})`} onPress={() => navigation.navigate('Cart')} />
                </View>

                <View style={styles.switchRow}>
                    <Text>Dạng lưới</Text>
                    <Switch value={isTile} onValueChange={setIsTile} />
                    <Button title={refreshing ? 'Đang làm mới...' : 'Làm mới'} onPress={onRefresh} disabled={refreshing} />
                </View>
                <View style={styles.searchRow}>
                    <TextInput
                        style={styles.input}
                        placeholder="Tìm đồ uống..."
                        value={keyword}
                        onChangeText={setKeyword}
                    />
                    <Button title="Xóa" onPress={() => setKeyword('')} />
                </View>

                {selectedName !== '' && (
                    <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
                )}

                {loading ? (
                    <ActivityIndicator size="large" style={{ marginTop: 40 }} />
                ) : (
                    <FlatList
                        key={String(numColumns)}
                        data={data}
                        numColumns={numColumns}
                        columnWrapperStyle={numColumns > 1 ? { gap: 8 } : undefined}
                        keyExtractor={(item, i) => item?.id ?? `empty-${i}`}
                        renderItem={({ item }) =>
                            item ? (
                                <DrinkCard drink={item} onSelect={handleSelect} layout={isTile ? 'tile' : 'row'} />
                            ) : (
                                <View style={{ flex: 1 }} />
                            )}
                        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
                        ListEmptyComponent={<Text style={styles.empty}>Không tìm thấy đồ uống.</Text>}
                    />
                )}
            </View>
        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#fff' },
    container: { flex: 1, padding: 16 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
    selected: { marginBottom: 8, fontSize: 16, color: '#0a7' },
    switchRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
    input: { flex: 1, borderWidth: 1, borderColor: '#ccc', borderRadius: 8 },
    empty: { textAlign: 'center', marginTop: 24, color: '#666' },
    header: {flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'}
});