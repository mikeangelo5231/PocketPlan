import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

const SignupForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [signedUp, setSignedUp] = useState(false);
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [successMessage, setSuccessMessage] = useState(""); // New state for success messages

  const handleChange = (name, value) => {
    if (!signedUp) {
      setFormData({ ...formData, [name]: value });
    } else {
      setLoginData({ ...loginData, [name]: value });
    }
  };

  const handleSignup = () => {
    if (formData.password !== formData.confirmPassword) {
      setSuccessMessage("❌ Passwords don't match");
      return;
    }

    setSuccessMessage(`✅ Account created! Welcome, ${formData.username || "User"}!`);
    
    // Reset signup form after success
    setFormData({
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    });

    // Switch to login form after 2 seconds
    setTimeout(() => {
      setSignedUp(true);
      setSuccessMessage("");
    }, 2000);
  };

  const handleLogin = () => {
    if (loginData.email && loginData.password) {
      setSuccessMessage(`✅ Login Successful! Welcome back, ${loginData.email}!`);
      
      // Clear form and message after 2 seconds
      setTimeout(() => {
        setLoginData({ email: "", password: "" });
        setSuccessMessage("");
      }, 2000);
    } else {
      setSuccessMessage("❌ Please fill in both fields");
    }
  };

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>
        {signedUp ? "Login to Your Account" : "Create an Account"}
      </Text>

      {/* Success / Error Message */}
      {successMessage ? (
        <View style={styles.messageContainer}>
          <Text style={styles.messageText}>{successMessage}</Text>
        </View>
      ) : null}

      {/* Form Inputs */}
      {!signedUp ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter your username"
            value={formData.username}
            onChangeText={(text) => handleChange("username", text)}
          />

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={formData.email}
            onChangeText={(text) => handleChange("email", text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={formData.password}
            onChangeText={(text) => handleChange("password", text)}
            secureTextEntry
          />

          <TextInput
            style={styles.input}
            placeholder="Confirm your password"
            value={formData.confirmPassword}
            onChangeText={(text) => handleChange("confirmPassword", text)}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={loginData.email}
            onChangeText={(text) => handleChange("email", text)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={loginData.password}
            onChangeText={(text) => handleChange("password", text)}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
};

export default SignupForm;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#fff9e6",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
    color: "#000000ff",
  },
  messageContainer: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#D4EDDA", // Green background for success
  },
  messageText: {
    color: "#155724",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: 14,
    marginBottom: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#5d98aaff",
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    backgroundColor: "#13b4b9ff",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    fontSize: 18,
    color: "#000000ff",
    fontWeight: "700",
  },
});
