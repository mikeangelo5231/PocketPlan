import { StyleSheet, TouchableOpacity } from 'react-native';
import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#e0f7fa', dark: '#808180ff' }}
      headerImage={<ThemedView style={styles.headerShape} />}
    >
      {/* Header Section */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.title}>
          PocketPlan
        </ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedText type="subtitle" style={styles.subtitle}>
        Balance your goals and your growth.
      </ThemedText>

      {/* Wallet Overview Cards */}
      <ThemedView style={styles.cardContainer}>
        <TouchableOpacity onPress={() => router.push('/balance-form')}>
          <ThemedView style={[styles.card, styles.primaryCard]}>
            <ThemedText type="subtitle" style={styles.cardTitle}>💸 Balance</ThemedText>
            <ThemedText style={styles.balanceText}>$0</ThemedText>
            <ThemedText style={styles.cardHint}>Enter your income this week</ThemedText>
          </ThemedView>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/spending-screen')}>
          <ThemedView style={[styles.card, styles.secondaryCard]}>
            <ThemedText type="subtitle" style={styles.cardTitle}>📊 Spending</ThemedText>
            <ThemedText style={styles.cardText}>
              Track where your money flows daily. Build awareness for smarter choices.
            </ThemedText>
          </ThemedView>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push('/goals-form')}>
          <ThemedView style={[styles.card, styles.secondaryCard]}>
            <ThemedText type="subtitle" style={styles.cardTitle}>🎯 Goals</ThemedText>
            <ThemedText style={styles.cardText}>
              Set savings goals and see your progress grow with consistency.
            </ThemedText>
          </ThemedView>
        </TouchableOpacity>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerShape: {
    backgroundColor: '#312020ff',
    height: 120,
    width: '100%',
    borderBottomLeftRadius: 80,
    borderBottomRightRadius: 80,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 30,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.5,
  },
  subtitle: {
    marginTop: 6,
    color: '#dcdcff',
    fontStyle: 'italic',
    fontSize: 16,
  },
  cardContainer: {
    marginTop: 28,
    gap: 18,
  },
  card: {
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 6,
  },
  primaryCard: {
    backgroundColor: '#312020ff',
    borderColor: '#c9c8c8ff',
    borderWidth: 1,
  },
  secondaryCard: {
    backgroundColor: '#312020ff',
    borderColor: '#e2e2f1',
    borderWidth: 1,
  },
  cardTitle: {
    color: '#ebeceeff',
    marginBottom: 6,
    fontWeight: '700',
    fontSize: 16,
  },
  balanceText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '800',
    marginTop: 4,
  },
  cardHint: {
    color: '#dcdcff',
    marginTop: 6,
    fontSize: 13,
  },
  cardText: {
    color: '#f3ededff',
    marginTop: 6,
    fontSize: 15,
  },
});
