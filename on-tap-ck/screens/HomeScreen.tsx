import { ActivityIndicator, FlatList, StyleSheet, Switch, Text, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { loadDrinks } from '../data/DRINKS';
import DrinkCard, { Drink } from '../components/DrinkCard';

const HomeScreen = () => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedName, setSelectedName] = useState("");
    const [isTile, setIsTile] = useState(false);
    const [refreshing, setRefreshing] = useState(false);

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

    const handleSelect = useCallback(
        (id: string) => {
            const found = drinks.find((d) => d.id === id);
            if (found) setSelectedName(found.name);
        },
        [drinks]
    );

    const numColumns = isTile ? 2 : 1;

    const data: (Drink | null)[] = isTile && drinks.length % 2 ? [...drinks, null] : drinks;

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Cafe Menu</Text>
                <Text>Dạng lưới</Text>
                <Switch value={isTile} onValueChange={setIsTile} />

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
});