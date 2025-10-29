// app/spending-screen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

interface SpendingItem {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export default function SpendingScreen() {
  const [spendings, setSpendings] = useState<SpendingItem[]>([]);

  const router = useRouter();

  // Form states
  const [sendMoney, setSendMoney] = useState({ name: '', number: '', amount: '', location: '' });
  const [payBill, setPayBill] = useState({ name: '', number: '', amount: '', location: '' });
  const [payTax, setPayTax] = useState({ name: '', number: '', amount: '', location: '' });
  const [payDebt, setPayDebt] = useState({ name: '', number: '', amount: '', location: '' });

  // Show/Hide forms
  const [showSendMoney, setShowSendMoney] = useState(true);
  const [showPayBill, setShowPayBill] = useState(true);
  const [showPayTax, setShowPayTax] = useState(true);
  const [showPayDebt, setShowPayDebt] = useState(true);

  const addSpendingRecord = (
    type: string,
    data: { name: string; number: string; amount: string; location: string },
    setShowForm: React.Dispatch<React.SetStateAction<boolean>>,
    setState: React.Dispatch<React.SetStateAction<{ name: string; number: string; amount: string; location: string }>>
  ) => {
    const { name, number, amount, location } = data;
    if (!name || !number || !amount || !location) {
      Alert.alert('Error', 'Please fill out all fields.');
      return;
    }

    const newItem: SpendingItem = {
      id: Date.now().toString(),
      description: `${type} to ${name} (${location})`,
      amount: parseFloat(amount),
      date: new Date().toLocaleDateString(),
    };

    setSpendings([newItem, ...spendings]);
    Alert.alert('Success', `${type} completed successfully!`);

    // Clear form and hide it
    setState({ name: '', number: '', amount: '', location: '' });
    setShowForm(false);
  };

  const renderForm = (
    title: string,
    state: { name: string; number: string; amount: string; location: string },
    setState: React.Dispatch<React.SetStateAction<{ name: string; number: string; amount: string; location: string }>>,
    showForm: boolean,
    setShowForm: React.Dispatch<React.SetStateAction<boolean>>
  ) => {
    if (!showForm) return null;
    return (
      <View style={{ marginBottom: 30 }}>
        <Text style={[styles.title, { marginTop: 20 }]}>{title}</Text>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={state.name}
          onChangeText={(text) => setState({ ...state, name: text })}
        />
        <TextInput
          style={styles.input}
          placeholder="Number"
          value={state.number}
          onChangeText={(text) => setState({ ...state, number: text })}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Amount"
          value={state.amount}
          onChangeText={(text) => setState({ ...state, amount: text })}
          keyboardType="numeric"
        />
        <TextInput
          style={styles.input}
          placeholder="Location"
          value={state.location}
          onChangeText={(text) => setState({ ...state, location: text })}
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => addSpendingRecord(title, state, setShowForm, setState)}
        >
          <Text style={styles.buttonText}>{title}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Spending Tracker</Text>

      {/* Spending History */}
      <FlatList
        data={spendings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.spendingItem}>
            <Text>{item.description}</Text>
            <Text>${item.amount.toFixed(2)}</Text>
            <Text>{item.date}</Text>
          </View>
        )}
      />

      {/* Forms */}
      {renderForm('Send Money', sendMoney, setSendMoney, showSendMoney, setShowSendMoney)}
      {renderForm('Pay Bill', payBill, setPayBill, showPayBill, setShowPayBill)}
      {renderForm('Pay Tax', payTax, setPayTax, showPayTax, setShowPayTax)}
      {renderForm('Pay Debt', payDebt, setPayDebt, showPayDebt, setShowPayDebt)}

      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#312020ff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  spendingItem: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
});
