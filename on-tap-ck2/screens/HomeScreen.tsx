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
        <SafeAreaView>
            <View style={styles.header}>
                <Text style={styles.logo}>Cafe Menu</Text>
            </View>

            {loading
                ? <ActivityIndicator size={'large'} style={{ marginTop: 48 }} />
                : <FlatList
                    data={drinks}
                    keyExtractor={(item, i) => item?.id ?? `empty-${i}`}
                    renderItem={({ item }) =>
                        item ? (
                            <View style={styles.card}>
                                <Text>{item.name}</Text>
                                <Text>{item.rating}</Text>
                                <Text>{item.isAvailable ? '✅' : '❌'}</Text>
                            </View>
                        ) : (<View style={{ flex: 1 }} />)
                    }
                />
            }

        </SafeAreaView>
    )
}

export default HomeScreen

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: 15,
        borderBottomColor: 'black',
        borderBottomWidth: 2
    },
    logo: {
        fontSize: 28,
        fontWeight: 'bold'
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: 1,
        padding: 5,
        borderColor: 'black',
        borderWidth: 1
    }
})