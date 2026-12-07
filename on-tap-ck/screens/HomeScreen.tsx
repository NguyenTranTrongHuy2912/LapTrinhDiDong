import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Drink, loadDrinks } from '../data/DRINKS';

const HomeScreen = () => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDrinks().then((data) => {
            setDrinks(data);
            setLoading(false);
        })
    }, [])

    return (
        <SafeAreaView style={styles.safe}>
            <View style={styles.container}>
                <Text style={styles.title}>Cafe Menu</Text>

                {loading
                    ? (<ActivityIndicator />)
                    : (
                        <FlatList
                            data={drinks}
                            keyExtractor={(item) => item.id}
                            renderItem={({ item }) => (
                                <View style={styles.item}>
                                    <Text style={styles.name}>{item.name}</Text>
                                    <Text>⭐{item.rating}</Text>
                                    <Text>{(item.isAvailable) ? "✅" : "❌"}</Text>
                                </View>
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
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    name: { flex: 1, fontSize: 16 },
})