import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/hooks/auth-store';
import { useTheme } from '@/components/ThemeProvider';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { 
  Building2, 
  Users, 
  Phone, 
  Mail, 
  Server, 
  Lock, 
  User,
  ArrowLeft,
  CheckCircle 
} from 'lucide-react-native';
import { AccountType, NewBusinessSignup, UserAccountRequest, IMAPSettings } from '@/types/auth';

type SignupStep = 'account_type' | 'new_business' | 'existing_business' | 'imap_setup' | 'admin_setup' | 'success';

export default function SignupScreen() {
  const router = useRouter();
  const { signupNewBusiness, requestUserAccount, findBusinessByAuthEmail, isLoading, error } = useAuth();
  const { theme } = useTheme();
  
  const [currentStep, setCurrentStep] = useState<SignupStep>('account_type');
  const [accountType, setAccountType] = useState<AccountType | null>(null);
  
  // New Business Form Data
  const [companyName, setCompanyName] = useState<string>('');
  const [businessPhone, setBusinessPhone] = useState<string>('');
  const [authEmail, setAuthEmail] = useState<string>('');
  
  // IMAP Settings
  const [imapHost, setImapHost] = useState<string>('');
  const [imapPort, setImapPort] = useState<string>('993');
  const [imapUsername, setImapUsername] = useState<string>('');
  const [imapPassword, setImapPassword] = useState<string>('');
  const [imapSecure] = useState<boolean>(true);
  
  // Admin User Data
  const [adminUsername, setAdminUsername] = useState<string>('');
  const [adminPassword, setAdminPassword] = useState<string>('');
  const [adminPhone, setAdminPhone] = useState<string>('');
  const [adminEmail, setAdminEmail] = useState<string>('');
  
  // Existing Business User Data
  const [businessAuthEmail, setBusinessAuthEmail] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');
  const [userEmail, setUserEmail] = useState<string>('');
  const [userPassword, setUserPassword] = useState<string>('');

  const handleAccountTypeSelection = (type: AccountType) => {
    setAccountType(type);
    if (type === 'new_business') {
      setCurrentStep('new_business');
    } else {
      setCurrentStep('existing_business');
    }
  };

  const handleNewBusinessNext = () => {
    if (!companyName.trim() || !businessPhone.trim() || !authEmail.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    
    if (!authEmail.includes('noreply-2FA@') || !authEmail.includes('.com')) {
      Alert.alert('Error', 'Authentication email must be in format: noreply-2FA@companywebsite.com');
      return;
    }
    
    // Auto-populate IMAP username with auth email
    setImapUsername(authEmail);
    setCurrentStep('imap_setup');
  };

  const handleImapNext = () => {
    if (!imapHost.trim() || !imapPort.trim() || !imapUsername.trim() || !imapPassword.trim()) {
      Alert.alert('Error', 'Please fill in all IMAP settings');
      return;
    }
    setCurrentStep('admin_setup');
  };

  const handleNewBusinessSignup = async () => {
    if (!adminUsername.trim() || !adminPassword.trim() || !adminPhone.trim() || !adminEmail.trim()) {
      Alert.alert('Error', 'Please fill in all admin account details');
      return;
    }

    const imapSettings: IMAPSettings = {
      host: imapHost,
      port: parseInt(imapPort),
      username: imapUsername,
      password: imapPassword,
      secure: imapSecure,
    };

    const signupData: NewBusinessSignup = {
      companyName,
      phone: businessPhone,
      authEmail,
      imapSettings,
      adminUsername,
      adminPassword,
      adminPhone,
      adminEmail,
    };

    try {
      await signupNewBusiness(signupData);
      setCurrentStep('success');
    } catch (err) {
      console.error('Signup error:', err);
    }
  };

  const handleExistingBusinessNext = () => {
    if (!businessAuthEmail.trim()) {
      Alert.alert('Error', 'Please enter the business authentication email');
      return;
    }

    const business = findBusinessByAuthEmail(businessAuthEmail);
    if (!business) {
      Alert.alert('Error', 'Business not found. Please verify the authentication email.');
      return;
    }

    Alert.alert(
      'Business Found',
      `Found business: ${business.companyName}. Please fill in your user details.`,
      [{ text: 'Continue', onPress: () => {} }]
    );
  };

  const handleUserAccountRequest = async () => {
    if (!username.trim() || !userPhone.trim() || !userEmail.trim() || !userPassword.trim()) {
      Alert.alert('Error', 'Please fill in all user account details');
      return;
    }

    const requestData: UserAccountRequest = {
      businessAuthEmail,
      username,
      phone: userPhone,
      email: userEmail,
      password: userPassword,
    };

    try {
      await requestUserAccount(requestData);
      setCurrentStep('success');
    } catch (err) {
      console.error('User account request error:', err);
    }
  };

  const renderAccountTypeSelection = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>
        Account Setup
      </Text>
      <Text style={[styles.stepDescription, { color: theme.text + 'CC' }]}>
        Are you setting up a new business account or requesting access to an existing business?
      </Text>
      
      <View style={styles.optionButtonContainer}>
        <Building2 size={20} color={theme.primary} style={styles.optionIcon} />
        <Button
          title="New Business Account"
          onPress={() => handleAccountTypeSelection('new_business')}
          style={[styles.optionButton, { backgroundColor: theme.primary + '20' }]}
          textStyle={{ color: theme.primary }}
          testID="new-business-button"
        />
      </View>
      
      <View style={styles.optionButtonContainer}>
        <Users size={20} color={theme.primary} style={styles.optionIcon} />
        <Button
          title="Access Existing Business"
          onPress={() => handleAccountTypeSelection('existing_business')}
          style={[styles.optionButton, { backgroundColor: theme.primary + '20' }]}
          textStyle={{ color: theme.primary }}
          testID="existing-business-button"
        />
      </View>
    </View>
  );

  const renderNewBusinessForm = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>
        New Business Setup
      </Text>
      <Text style={[styles.stepDescription, { color: theme.text + 'CC' }]}>
        Enter your business information. You must have previously set up with MPR Designs.
      </Text>
      
      <View style={styles.inputWithIcon}>
        <Building2 size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Company Name"
          value={companyName}
          onChangeText={setCompanyName}
          placeholder="Enter your company name"
          containerStyle={styles.inputContainer}
          testID="company-name-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Phone size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Business Phone (Previously set up with MPR Designs)"
          value={businessPhone}
          onChangeText={setBusinessPhone}
          placeholder="+1-555-0123"
          keyboardType="phone-pad"
          containerStyle={styles.inputContainer}
          testID="business-phone-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Mail size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Authentication Email"
          value={authEmail}
          onChangeText={setAuthEmail}
          placeholder="noreply-2FA@companywebsite.com"
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          error={error ?? undefined}
          testID="auth-email-input"
        />
      </View>
      
      <View style={styles.buttonRow}>
        <View style={styles.buttonWithIcon}>
          <ArrowLeft size={16} color={theme.text} style={styles.buttonIcon} />
          <Button
            title="Back"
            onPress={() => setCurrentStep('account_type')}
            style={[styles.backButton, { backgroundColor: theme.text + '20' }]}
            textStyle={{ color: theme.text }}
          />
        </View>
        <Button
          title="Next"
          onPress={handleNewBusinessNext}
          style={styles.nextButton}
        />
      </View>
    </View>
  );

  const renderImapSetup = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>
        Email Configuration
      </Text>
      <Text style={[styles.stepDescription, { color: theme.text + 'CC' }]}>
        Configure your IMAP settings to receive emails and messages.
      </Text>
      
      <View style={styles.inputWithIcon}>
        <Server size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="IMAP Host"
          value={imapHost}
          onChangeText={setImapHost}
          placeholder="mail.yourcompany.com"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          testID="imap-host-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Server size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="IMAP Port"
          value={imapPort}
          onChangeText={setImapPort}
          placeholder="993"
          keyboardType="number-pad"
          containerStyle={styles.inputContainer}
          testID="imap-port-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <User size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="IMAP Username"
          value={imapUsername}
          onChangeText={setImapUsername}
          placeholder="noreply-2FA@companywebsite.com"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          testID="imap-username-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Lock size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="IMAP Password"
          value={imapPassword}
          onChangeText={setImapPassword}
          placeholder="Enter IMAP password"
          secureTextEntry
          containerStyle={styles.inputContainer}
          testID="imap-password-input"
        />
      </View>
      
      <View style={styles.buttonRow}>
        <View style={styles.buttonWithIcon}>
          <ArrowLeft size={16} color={theme.text} style={styles.buttonIcon} />
          <Button
            title="Back"
            onPress={() => setCurrentStep('new_business')}
            style={[styles.backButton, { backgroundColor: theme.text + '20' }]}
            textStyle={{ color: theme.text }}
          />
        </View>
        <Button
          title="Next"
          onPress={handleImapNext}
          style={styles.nextButton}
        />
      </View>
    </View>
  );

  const renderAdminSetup = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>
        Admin Account Setup
      </Text>
      <Text style={[styles.stepDescription, { color: theme.text + 'CC' }]}>
        Create your administrator account with 2FA authentication.
      </Text>
      
      <View style={styles.inputWithIcon}>
        <User size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Admin Username"
          value={adminUsername}
          onChangeText={setAdminUsername}
          placeholder="Enter admin username"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          testID="admin-username-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Lock size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Admin Password"
          value={adminPassword}
          onChangeText={setAdminPassword}
          placeholder="Enter secure password"
          secureTextEntry
          containerStyle={styles.inputContainer}
          testID="admin-password-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Phone size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Admin Phone (for 2FA)"
          value={adminPhone}
          onChangeText={setAdminPhone}
          placeholder="+1-555-0123"
          keyboardType="phone-pad"
          containerStyle={styles.inputContainer}
          testID="admin-phone-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Mail size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Admin Email"
          value={adminEmail}
          onChangeText={setAdminEmail}
          placeholder="admin@yourcompany.com"
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          error={error ?? undefined}
          testID="admin-email-input"
        />
      </View>
      
      <View style={styles.buttonRow}>
        <View style={styles.buttonWithIcon}>
          <ArrowLeft size={16} color={theme.text} style={styles.buttonIcon} />
          <Button
            title="Back"
            onPress={() => setCurrentStep('imap_setup')}
            style={[styles.backButton, { backgroundColor: theme.text + '20' }]}
            textStyle={{ color: theme.text }}
          />
        </View>
        <Button
          title="Create Business Account"
          onPress={handleNewBusinessSignup}
          isLoading={isLoading}
          style={styles.nextButton}
        />
      </View>
    </View>
  );

  const renderExistingBusinessForm = () => (
    <View style={styles.stepContainer}>
      <Text style={[styles.stepTitle, { color: theme.text }]}>
        Request User Access
      </Text>
      <Text style={[styles.stepDescription, { color: theme.text + 'CC' }]}>
        Enter the business authentication email to request user access.
      </Text>
      
      <View style={styles.inputWithIcon}>
        <Mail size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Business Authentication Email"
          value={businessAuthEmail}
          onChangeText={setBusinessAuthEmail}
          placeholder="noreply-2FA@companywebsite.com"
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          onBlur={handleExistingBusinessNext}
          testID="business-auth-email-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <User size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Your Username"
          value={username}
          onChangeText={setUsername}
          placeholder="Enter desired username"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          testID="user-username-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Phone size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Your Phone (for 2FA)"
          value={userPhone}
          onChangeText={setUserPhone}
          placeholder="+1-555-0123"
          keyboardType="phone-pad"
          containerStyle={styles.inputContainer}
          testID="user-phone-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Mail size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Your Email"
          value={userEmail}
          onChangeText={setUserEmail}
          placeholder="your.email@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          containerStyle={styles.inputContainer}
          testID="user-email-input"
        />
      </View>
      
      <View style={styles.inputWithIcon}>
        <Lock size={20} color={theme.text + 'CC'} style={styles.inputIcon} />
        <Input
          label="Password"
          value={userPassword}
          onChangeText={setUserPassword}
          placeholder="Enter secure password"
          secureTextEntry
          containerStyle={styles.inputContainer}
          error={error ?? undefined}
          testID="user-password-input"
        />
      </View>
      
      <View style={styles.buttonRow}>
        <View style={styles.buttonWithIcon}>
          <ArrowLeft size={16} color={theme.text} style={styles.buttonIcon} />
          <Button
            title="Back"
            onPress={() => setCurrentStep('account_type')}
            style={[styles.backButton, { backgroundColor: theme.text + '20' }]}
            textStyle={{ color: theme.text }}
          />
        </View>
        <Button
          title="Request Access"
          onPress={handleUserAccountRequest}
          isLoading={isLoading}
          style={styles.nextButton}
        />
      </View>
    </View>
  );

  const renderSuccess = () => (
    <View style={styles.stepContainer}>
      <View style={styles.successIcon}>
        <CheckCircle size={64} color={theme.primary} />
      </View>
      
      <Text style={[styles.stepTitle, { color: theme.text, textAlign: 'center' }]}>
        {accountType === 'new_business' ? 'Business Account Created!' : 'Access Request Submitted!'}
      </Text>
      
      <Text style={[styles.stepDescription, { color: theme.text + 'CC', textAlign: 'center' }]}>
        {accountType === 'new_business' 
          ? 'Your business account has been successfully created. You can now sign in with your admin credentials.'
          : 'Your access request has been submitted to the business administrator. You will receive a notification once approved.'
        }
      </Text>
      
      <Button
        title="Go to Sign In"
        onPress={() => router.replace('/login')}
        style={styles.successButton}
        testID="go-to-signin-button"
      />
    </View>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'account_type':
        return renderAccountTypeSelection();
      case 'new_business':
        return renderNewBusinessForm();
      case 'imap_setup':
        return renderImapSetup();
      case 'admin_setup':
        return renderAdminSetup();
      case 'existing_business':
        return renderExistingBusinessForm();
      case 'success':
        return renderSuccess();
      default:
        return renderAccountTypeSelection();
    }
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

        <View style={[styles.formContainer, { backgroundColor: theme.surface }]}>
          {renderCurrentStep()}
        </View>

        {currentStep !== 'success' && (
          <Button
            title="Already have an account? Sign In"
            onPress={() => router.replace('/login')}
            style={[styles.linkButton, { backgroundColor: 'transparent' }]}
            textStyle={{ color: theme.primary }}
            testID="signin-link-button"
          />
        )}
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
    fontWeight: 'bold' as const,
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
  stepContainer: {
    width: '100%',
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: 'bold' as const,
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    marginBottom: 24,
    lineHeight: 22,
  },
  optionButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  optionButton: {
    flex: 1,
    marginLeft: 12,
  },
  optionIcon: {
    marginRight: 8,
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  inputIcon: {
    marginTop: 40,
    marginRight: 8,
  },
  inputContainer: {
    flex: 1,
    marginBottom: 0,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
    gap: 12,
  },
  buttonWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  buttonIcon: {
    marginRight: 8,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  successIcon: {
    alignItems: 'center',
    marginBottom: 24,
  },
  successButton: {
    marginTop: 24,
  },
  linkButton: {
    marginTop: 16,
  },
});