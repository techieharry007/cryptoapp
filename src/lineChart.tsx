import React from 'react';
import {Dimensions, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

interface LineChartComponentProps {
  dataPoints: number[];
}
const TIME=[
  "00:00",
  "01:00",
  "02:00",
  "03:00",
  "04:00",
  "05:00",
  "06:00",
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00"
]
const screenWidth = Dimensions.get('window').width;

const LineChartComponent: React.FC<LineChartComponentProps> = ({
  dataPoints,
}) => {
  if (!dataPoints?.length) return null;
  return (
    <View>
      <LineChart
        data={{
          labels: TIME,
          datasets: [
            {
              data: [
                ...dataPoints
              ],
            },
          ],
        }}
        width={screenWidth - 5} // chart width
        height={250}
        yAxisLabel="$"
        yAxisSuffix=""
        chartConfig={{
          backgroundColor: '#f0f00f',
          backgroundGradientFrom: '#f7f7f7',
          backgroundGradientTo: '#eaeaea',
          decimalPlaces: 2,
          color: (opacity = 1) => `rgba(34, 128, 176, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#fbff1eff',
          },
        }}
        bezier
        style={{
          alignSelf: 'center',
        }}
      />
    </View>
  );
};

export default LineChartComponent;
