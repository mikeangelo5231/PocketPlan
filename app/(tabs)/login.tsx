import { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // New state for success
  const navigation = useNavigation();

  const handleLogin = () => {
    // Set the success message
    setSuccessMessage(`Login Successful! Welcome back, ${email || 'Guest'}!`);

    // Optional: navigate after 2 seconds
    setTimeout(() => {
      setSuccessMessage('');
      navigation.navigate('index'); // Navigate to home
    }, 2000);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#0dceb1ff', dark: '#e5ececff' }}
      headerImage={<ThemedView style={styles.headerAccent} />}
    >
      {/* Title */}
      <ThemedView style={styles.titleContainer}>
        <IconSymbol name="lock" size={36} color="#207070" style={{ marginRight: 8 }} />
        <ThemedText type="title" style={styles.title}>
          Log In
        </ThemedText>
      </ThemedView>

      {/* Subtitle */}
      <ThemedText style={styles.subtitle}>
        Welcome back to <ThemedText type="defaultSemiBold">PocketPlan</ThemedText> — your smart daily planner.
      </ThemedText>

      {/* Success Message */}
      {successMessage ? (
        <ThemedView style={styles.successContainer}>
          <ThemedText type="defaultSemiBold" style={styles.successText}>
            {successMessage}
          </ThemedText>
        </ThemedView>
      ) : null}

      {/* Form */}
      <ThemedView style={styles.formContainer}>
        <ThemedText type="subtitle" style={styles.label}>
          Email
        </ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter your email"
          placeholderTextColor="#9FCFC6"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <ThemedText type="subtitle" style={styles.label}>
          Password
        </ThemedText>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor="#9FCFC6"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <ThemedText type="defaultSemiBold" style={styles.buttonText}>
            Log In
          </ThemedText>
        </TouchableOpacity>

        <View style={styles.footerContainer}>
          <ThemedText style={styles.footerText}>
            Don’t have an account?{' '}
            <ThemedText type="link" style={styles.linkText}>
              Sign Up
            </ThemedText>
          </ThemedText>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerAccent: {
    backgroundColor: '#B6E2D3',
    height: 120,
    width: '100%',
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontFamily: Fonts.rounded,
    fontSize: 32,
    color: '#fbffffff',
  },
  subtitle: {
    marginTop: 8,
    color: '#3E7C74',
    fontSize: 16,
    lineHeight: 22,
  },
  successContainer: {
    marginTop: 15,
    padding: 12,
    backgroundColor: '#D4EDDA',
    borderRadius: 12,
  },
  successText: {
    color: '#155724',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  formContainer: {
    marginTop: 30,
    backgroundColor: '#EAF8F6',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 5,
  },
  label: {
    marginBottom: 6,
    color: '#134E4A',
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#CDEDE8',
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 20,
    fontSize: 16,
    color: '#134E4A',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  button: {
    backgroundColor: '#3A7BD5',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#3A7BD5',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    letterSpacing: 0.5,
  },
  footerContainer: {
    marginTop: 18,
    alignItems: 'center',
  },
  footerText: {
    color: '#3E7C74',
    fontSize: 14,
  },
  linkText: {
    color: '#3A7BD5',
    fontWeight: '600',
  },
});
