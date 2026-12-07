import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { loadDrinks } from '../data/DRINKS';
import DrinkCard, { Drink } from '../components/DrinkCard';

const HomeScreen = () => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedName, setSelectedName] = useState("");

    useEffect(() => {
        loadDrinks().then((data) => {
            setDrinks(data);
            setLoading(false);
        })
    }, [])

    const handleSelect = useCallback(
        (id: string) => {
            const found = drinks.find((d) => d.id === id);
            if (found) setSelectedName(found.name);
        },
        [drinks]
    );

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Cafe Menu</Text>

                {selectedName !== '' && (
                    <Text style={styles.selected}>Đã chọn: {selectedName}</Text>
                )}

                {loading ? (
                    <ActivityIndicator size="large" style={{ marginTop: 40 }} />
                ) : (
                    <FlatList
                        data={drinks}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <DrinkCard drink={item} onSelect={handleSelect} />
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