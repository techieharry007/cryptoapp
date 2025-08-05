import {StyleSheet, View } from 'react-native';
import PriceDisplay from './src/priceComponent';
import { BinancePriceProvider } from './src/context/socketContext';

function App() {

  return (
    <BinancePriceProvider>
      <View style={styles.container}>
        <PriceDisplay />
      </View>
        
    </BinancePriceProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
