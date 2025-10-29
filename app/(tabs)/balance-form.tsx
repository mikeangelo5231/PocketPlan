// app/(tabs)/balanceform.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router'; // useRouter from expo-router

export default function BalanceForm() {
  const initialBalance = 0;
  const initialWeeklyChange = 180;

  const [balance, setBalance] = useState(initialBalance);
  const [weeklyChange, setWeeklyChange] = useState(initialWeeklyChange);
  const [inputAmount, setInputAmount] = useState('');

  const router = useRouter(); // Hook for navigation

  const handleUpdateBalance = () => {
    const amount = parseFloat(inputAmount);
    if (isNaN(amount)) {
      Alert.alert('Invalid input', 'Please enter a valid number');
      return;
    }
    const newBalance = balance + amount;
    const newWeeklyChange = weeklyChange + amount;

    setBalance(newBalance);
    setWeeklyChange(newWeeklyChange);
    setInputAmount('');
  };

  const handleRestartBalance = () => {
    setBalance(initialBalance);
    setWeeklyChange(initialWeeklyChange);
    setInputAmount('');
  };

  const handleViewHistory = () => {
    // Navigate to the balancehistory screen
    router.push({
      pathname: '/(tabs)/balancehistory',
      params: {
        currentBalance: balance.toString(),
        weeklyChange: weeklyChange.toString(),
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Balance</Text>

      <View style={styles.balanceCard}>
        <Text style={styles.balanceAmount}>${balance.toFixed(2)}</Text>
        <Text style={styles.balanceChange}>
          {weeklyChange >= 0 ? '+' : '-'} ${Math.abs(weeklyChange).toFixed(2)} this week
        </Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Enter amount"
        keyboardType="numeric"
        placeholderTextColor="#999"
        value={inputAmount}
        onChangeText={setInputAmount}
      />

      <TouchableOpacity style={styles.button} onPress={handleUpdateBalance}>
        <Text style={styles.buttonText}>Update Balance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.restartButton]} onPress={handleRestartBalance}>
        <Text style={[styles.buttonText, styles.restartButtonText]}>Restart Balance</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.historyButton]} onPress={handleViewHistory}>
        <Text style={styles.buttonText}>View Balance History</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F0F2',
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#2A2A2A',
    marginBottom: 24,
  },
  balanceCard: {
    width: '100%',
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
    marginBottom: 32,
    alignItems: 'center',
  },
  balanceAmount: {
    fontSize: 36,
    fontWeight: '900',
    color: '#3A7BD5',
    marginBottom: 6,
  },
  balanceChange: {
    fontSize: 16,
    color: '#42B883',
    fontWeight: '600',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    marginBottom: 24,
    color: '#333',
  },
  button: {
    backgroundColor: '#3A7BD5',
    paddingVertical: 14,
    paddingHorizontal: 60,
    borderRadius: 25,
    shadowColor: '#3A7BD5',
    shadowOpacity: 0.6,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
    textAlign: 'center',
  },
  restartButton: {
    backgroundColor: '#D9534F',
    shadowColor: '#D9534F',
  },
  restartButtonText: {
    color: '#fff',
  },
  historyButton: {
    backgroundColor: '#42B883', // Green color for history
    shadowColor: '#42B883',
  },
});
