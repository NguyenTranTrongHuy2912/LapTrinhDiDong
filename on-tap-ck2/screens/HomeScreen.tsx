import { ActivityIndicator, Button, FlatList, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useCallback, useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { loadDrinks } from '../data/DRINKS';
import DrinkCard, { Drink } from '../component/DrinkCard';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/type';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../store/cartSlice';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
    const [drinks, setDrinks] = useState<Drink[]>([]);
    const [loading, setLoading] = useState(true);

    const [selected, setSelectedName] = useState('');

    const [isTile, setIsTile] = useState(false);

    const numColumns = isTile ? 2 : 1;

    // const data: (Drink | null)[] = isTile && drinks.length % 2 ? [...drinks, null] : drinks;

    const [refeshing, setRefreshing] = useState(false);

    const [input, setInput] = useState('');

    const cartCount = useSelector(selectCartCount);

    const onRefresh = useCallback(async () => {
        setRefreshing(true);
        setDrinks(await loadDrinks());
        setRefreshing(false);
    }, []);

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
            navigation.navigate('Detail', { id });
        },
        [drinks, navigation]
    );

    const filtered = drinks.filter((d) =>
        d.name.toLowerCase().includes(input.trim().toLowerCase())
    );

    const data: (Drink | null)[] = isTile && filtered.length % 2 ? [...filtered, null] : filtered;
    return (
        <SafeAreaView>
            <View style={styles.header}>
                <Text style={styles.logo}>Cafe Menu</Text>
                <Button title={`Giỏ hàng (${cartCount})`} onPress={() => navigation.navigate('Cart')} />
            </View>

            <View style={styles.header2}>
                <View style={styles.sw}>
                    <Text>Dạng lưới: </Text>
                    <Switch value={isTile} onValueChange={setIsTile} />
                </View>
                <Button title={refeshing ? 'Đang làm mới' : 'Làm mới'} onPress={onRefresh} disabled={refeshing} />
            </View>

            <View style={styles.header2}>
                <TextInput
                    style={styles.input}
                    placeholder='Tìm đồ uống...'
                    value={input}
                    onChangeText={setInput} />
                <Button title='Xóa' onPress={() => { setInput('') }} disabled={refeshing} />
            </View>

            {selected !== '' && <Text style={styles.chon}>Bạn đã chọn: {selected}</Text>}
            {loading
                ? <ActivityIndicator size={'large'} style={{ marginTop: 48 }} />
                : <FlatList
                    data={data}
                    keyExtractor={(item, i) => item?.id ?? `empty-${i}`}
                    renderItem={({ item }) =>
                        item ? (
                            <DrinkCard drink={item} onSelect={handleSelect} layout={isTile ? 'tile' : 'row'} />
                        ) : (<View style={{ flex: 1 }} />)
                    }
                    key={String(numColumns)}
                    numColumns={numColumns}
                    columnWrapperStyle={numColumns > 1 ? { gap: 8 } : undefined}
                    ListEmptyComponent={<Text>Không tìm thấy đồ uống</Text>}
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
    header2: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 5
    },
    sw: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        fontSize: 28,
        fontWeight: 'bold'
    },
    chon: {
        color: 'green',
        marginBottom: 10
    },
    input: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        height: 30
    },
})