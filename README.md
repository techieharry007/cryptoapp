# 📈 Binance BTC/USDT Live Price Tracker

This is a **React Native** app that uses a WebSocket connection from the Binance crypto trading platform to receive **real-time BTC/USDT price updates**.

The app is built using [`@react-native-community/cli`](https://github.com/react-native-community/cli) and wrapped in a global context to manage the WebSocket connection efficiently across the app.

---

## 🧠 Features

- 📡 **Live WebSocket Integration** with Binance
- 🔄 **Global Context API** to propagate price updates across the app
- 💹 **Real-Time Price Display** with dynamic red/green coloring based on buyer/seller activity
- 📊 **Interactive Line Chart** to visualize recent BTC price movements
- ⚛️ Built with [**React Native**](https://reactnative.dev) for cross-platform support

---

## 🚀 Getting Started

> **Note**: Before running the app, make sure you've completed the official [React Native environment setup](https://reactnative.dev/docs/set-up-your-environment) for your OS and target platform (Android/iOS).

### Step 1: Install dependencies

```sh
# Using npm
npm install
npm run android
# tadda!! app is ready to use

# FOR BUILDING APK FILE USE ./gradlew assembleRelease inside android folder
