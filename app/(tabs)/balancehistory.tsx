// app/(tabs)/balancehistory.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert, TextInput } from 'react-native';
import { useRouter } from 'expo-router';

interface BalanceItem {
  id: string;
  date: string;
  balance: number;
  weeklyChange: number;
}

const initialHistory: BalanceItem[] = [
  { id: '1', date: '2025-10-22', balance: 1500, weeklyChange: 50 },
  { id: '2', date: '2025-10-15', balance: 1450, weeklyChange: -25 },
  { id: '3', date: '2025-10-08', balance: 1475, weeklyChange: 30 },
  { id: '4', date: '2025-10-01', balance: 1445, weeklyChange: -15 },
];

const BalanceHistory: React.FC = () => {
  const [history, setHistory] = useState<BalanceItem[]>(initialHistory);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingBalance, setEditingBalance] = useState('');
  const [editingWeeklyChange, setEditingWeeklyChange] = useState('');

  const router = useRouter();

  // Delete a single history item
  const handleDelete = (id: string) => {
    setHistory(history.filter((item) => item.id !== id));
  };

  // Clear all history
// Clear all history immediately
const handleClearHistory = () => {
  setHistory([]);
};


  // Start editing an item
  const handleEdit = (item: BalanceItem) => {
    setEditingItemId(item.id);
    setEditingBalance(item.balance.toString());
    setEditingWeeklyChange(item.weeklyChange.toString());
  };

  // Save updated history item
  const handleSaveEdit = () => {
    if (!editingItemId) return;
    const updatedHistory = history.map((item) => {
      if (item.id === editingItemId) {
        return {
          ...item,
          balance: parseFloat(editingBalance) || item.balance,
          weeklyChange: parseFloat(editingWeeklyChange) || item.weeklyChange,
        };
      }
      return item;
    });
    setHistory(updatedHistory);
    setEditingItemId(null);
    setEditingBalance('');
    setEditingWeeklyChange('');
  };

  const renderItem = ({ item }: { item: BalanceItem }) => (
    <View style={styles.historyCard}>
      {editingItemId === item.id ? (
        <>
          <TextInput
            style={styles.input}
            value={editingBalance}
            onChangeText={setEditingBalance}
            keyboardType="numeric"
            placeholder="Balance"
          />
          <TextInput
            style={styles.input}
            value={editingWeeklyChange}
            onChangeText={setEditingWeeklyChange}
            keyboardType="numeric"
            placeholder="Weekly Change"
          />
          <TouchableOpacity style={[styles.button, { backgroundColor: '#42b883' }]} onPress={handleSaveEdit}>
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={styles.dateText}>{item.date}</Text>
          <Text style={styles.balanceText}>Balance: ${item.balance.toFixed(2)}</Text>
          <Text
            style={[
              styles.changeText,
              { color: item.weeklyChange >= 0 ? 'green' : 'red' },
            ]}
          >
            Weekly Change: {item.weeklyChange >= 0 ? '+' : '-'}${Math.abs(item.weeklyChange).toFixed(2)}
          </Text>
          <View style={styles.actionButtons}>
            <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#f0ad4e' }]} onPress={() => handleEdit(item)}>
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.smallButton, { backgroundColor: '#d9534f' }]} onPress={() => handleDelete(item.id)}>
              <Text style={styles.buttonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Balance History</Text>

      <FlatList
        data={history}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />

      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <TouchableOpacity style={[styles.button, { marginRight: 10 }]} onPress={() => router.back()}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, { backgroundColor: '#d9534f' }]} onPress={handleClearHistory}>
          <Text style={styles.buttonText}>Clear All</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default BalanceHistory;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f7',
    padding: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginVertical: 16,
  },
  listContainer: {
    width: '100%',
    paddingBottom: 20,
  },
  historyCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 4,
  },
  balanceText: {
    fontSize: 18,
    fontWeight: '600',
  },
  changeText: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  smallButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginLeft: 8,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#2f95dc',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    fontSize: 16,
    marginBottom: 8,
  },
});
