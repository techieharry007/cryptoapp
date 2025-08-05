import React, { useEffect, useRef, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  StyleSheet,
  ListRenderItem,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { BinanceAggTrade, useBinancePrice } from './context/socketContext';
import LineChartComponent from './lineChart';

interface PriceItemProps {
  item: BinanceAggTrade;
  index: number;
}

const PriceCard: React.FC<PriceItemProps> = ({ item }) => (
  <View style={styles.card}>
    <Text style={styles.label}>BTC/USDT</Text>
    <Text style={[{ color: item.m ? 'green' : 'red' }, styles.price2]}>
      {item ? `$${parseFloat(item?.p).toLocaleString()}` : 'Loading...'}
    </Text>
  </View>
);

const PriceList: React.FC = () => {
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const [isAtBottom, setIsAtBottom] = useState(true);

  
  const flatListRef = useRef<FlatList<any>>(null);

  const { price } = useBinancePrice();
  
  const newPrice = price.slice(-400) ?? [];

  
  const renderItem: ListRenderItem<BinanceAggTrade> = ({ item, index }) => (
    <PriceCard item={item} index={index} />
  );

  function calculatePrice(list: BinanceAggTrade[]) {
    if (!list.length) return [];
    return list.map((e: BinanceAggTrade) => Number(e.p));
  }


// Track user scroll position
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;

    const paddingToBottom = 20;
    const isBottom =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - paddingToBottom;

    setIsAtBottom(isBottom);
  };

  useEffect(() => {
    if (!isUserScrolling && isAtBottom) {
      flatListRef.current?.scrollToEnd({ animated: true });
    }
  }, [newPrice]);

  const chatPrice = calculatePrice(newPrice);

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.graphContainer}>
        <LineChartComponent dataPoints={chatPrice} />
      </View>
      <View style={styles.priceContainer}>
        {newPrice.length ? (
          <View style={styles.title}>
            <Text style={styles.coin}>COIN</Text>
            <Text style={styles.price}>{'Price'}</Text>
          </View>
        ) : null}
        <FlatList
          data={newPrice}
          ref={flatListRef}
          keyExtractor={(_, index) => index.toString()}
          renderItem={renderItem}
          onScrollBeginDrag={() => setIsUserScrolling(true)}
          onScrollEndDrag={() => setIsUserScrolling(false)}
          onMomentumScrollEnd={() => setIsUserScrolling(false)}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={5}
          removeClippedSubviews={true}
          updateCellsBatchingPeriod={50}
          ListEmptyComponent={() => {
            return (
              <View style={styles.empty}>
                <ActivityIndicator color={'#f9dd46'} size={'large'} />
                <Text style={styles.coin}>fetching...</Text>
              </View>
            );
          }}
        />
      </View>
    </View>
  );
};

export default PriceList;

const styles = StyleSheet.create({
  empty: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  graphContainer: { flex: 0.4, backgroundColor: '#000' },
  priceContainer: { flex: 0.6, backgroundColor: '#000' },
  coin: { color: '#f9dd46', fontSize: 18, fontWeight: '500' },
  price2: { color: 'green', fontSize: 14, fontWeight: '500' },
  price: { color: 'green', fontSize: 18, fontWeight: '500' },
  title: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  card: {
    padding: 8,
    backgroundColor: '#30302e',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 0.5,
    color: '#f0f0f0',
  },
  label: {
    fontWeight: '600',
    marginBottom: 4,
    color: '#d1b51b',
  },
});
