import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { loadDrinks } from '../data/DRINKS';
import DrinkCard, { Drink } from '../component/DrinkCard';

const HomeScreen = () => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);

    const [selected, setSelectedName] = useState('');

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
            // navigation.navigate('Detail', { id });
        },
        [drinks]
    );

    return (
        <SafeAreaView>
            <View style={styles.header}>
                <Text style={styles.logo}>Cafe Menu</Text>
            </View>
            {selected !== '' && <Text style={styles.chon}>Bạn đã chọn: {selected}</Text>}
            {loading
                ? <ActivityIndicator size={'large'} style={{ marginTop: 48 }} />
                : <FlatList
                    data={drinks}
                    keyExtractor={(item, i) => item?.id ?? `empty-${i}`}
                    renderItem={({ item }) =>
                        item ? (
                            <DrinkCard drink={item} onSelect={handleSelect} layout='tile'/>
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
    chon:{
        color: 'green',
        marginBottom: 10
    }
})