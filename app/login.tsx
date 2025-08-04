import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Lock, User } from 'lucide-react-native';

export default function LoginScreen() {
  const router = useRouter();
  const { login, verify2FA, isLoading, isVerifying2FA, error } = useAuth();
  const { theme } = useTheme();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  
  const handleLogin = async () => {
    await login({ username, password });
  };
  
  const handleVerify = async () => {
    await verify2FA({ code: verificationCode });
  };
  
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        contentContainerStyle={[
          styles.container, 
          { backgroundColor: theme.background }
        ]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoContainer}>
          <Image 
            source={{ uri: 'https://r2-pub.rork.com/attachments/yfk0og2pe91y957wpofqs' }} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>
        
        <Text style={[styles.title, { color: theme.text }]}>
          Dash2FA
        </Text>
        
        <View style={styles.formContainer}>
          {isVerifying2FA ? (
            <>
              <Text style={[styles.subtitle, { color: theme.text }]}>
                Two-Factor Authentication
              </Text>
              
              <Text style={[styles.description, { color: theme.text + 'CC' }]}>
                Please enter the 6-digit verification code sent to your device.
              </Text>
              
              <Input
                label="Verification Code"
                value={verificationCode}
                onChangeText={setVerificationCode}
                placeholder="Enter 6-digit code"
                keyboardType="number-pad"
                maxLength={6}
                autoComplete="one-time-code"
                error={error ?? undefined}
                testID="verification-code-input"
              />
              
              <Button
                title="Verify"
                onPress={handleVerify}
                isLoading={isLoading}
                style={styles.button}
                testID="verify-button"
              />
            </>
          ) : (
            <>
              <Text style={[styles.subtitle, { color: theme.text }]}>
                Sign In
              </Text>
              
              <Text style={[styles.description, { color: theme.text + 'CC' }]}>
                Enter your credentials to access Dash2FA
              </Text>
              
              <View style={styles.inputContainer}>
                <User size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
                <Input
                  label="Username"
                  value={username}
                  onChangeText={setUsername}
                  placeholder="Enter your username"
                  autoCapitalize="none"
                  containerStyle={styles.input}
                  testID="username-input"
                />
              </View>
              
              <View style={styles.inputContainer}>
                <Lock size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
                <Input
                  label="Password"
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Enter your password"
                  secureTextEntry
                  containerStyle={styles.input}
                  error={error ?? undefined}
                  testID="password-input"
                />
              </View>
              
              <Button
                title="Sign In"
                onPress={handleLogin}
                isLoading={isLoading}
                style={styles.button}
                testID="login-button"
              />
              
              <Button
                title="Don't have an account? Sign Up"
                onPress={() => router.push('/signup')}
                style={[styles.linkButton, { backgroundColor: 'transparent' }]}
                textStyle={{ color: theme.primary }}
                testID="signup-link-button"
              />
              
              <Text style={[styles.hint, { color: theme.text + '80' }]}>
                Demo credentials: admin / password or user1 / password
              </Text>
              <Text style={[styles.hint, { color: theme.text + '80' }]}>
                Super Admin: mpr_super_admin / password
              </Text>
              <Text style={[styles.hint, { color: theme.text + '80' }]}>
                Demo 2FA code: 123456
              </Text>
              
              <Text style={[styles.footer, { color: theme.text + '60' }]}>
                © 2025 MPR Designs LLC. All rights reserved.
              </Text>
            </>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    width: 120,
    height: 80,
    marginBottom: 24,
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
  },
  formContainer: {
    width: '100%',
    maxWidth: 400,
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    marginBottom: 24,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  inputIcon: {
    marginTop: 40,
    marginRight: 8,
  },
  input: {
    flex: 1,
  },
  button: {
    marginTop: 16,
  },
  linkButton: {
    marginTop: 8,
  },
  hint: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 16,
  },
  brandText: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 32,
    textAlign: 'center',
  },
  footer: {
    fontSize: 12,
    textAlign: 'center',
    marginTop: 24,
  },
});