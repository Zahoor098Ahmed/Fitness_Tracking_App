import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Shield, Lock, Eye, Key, UserCheck } from 'lucide-react-native';

const PrivacySecurityScreen = ({ navigation }) => {
  const [isBiometricEnabled, setIsBiometricEnabled] = React.useState(true);
  const [isProfilePublic, setIsProfilePublic] = React.useState(false);

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 24, flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 15, marginRight: 15 }}
          >
            <ArrowLeft size={24} color="white" />
          </TouchableOpacity>
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>Privacy & Security</Text>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 24 }}>
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 15 }}>Security</Text>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 25, padding: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ backgroundColor: '#22c55e20', padding: 10, borderRadius: 12, marginRight: 15 }}>
                    <Shield size={18} color="#22c55e" />
                  </View>
                  <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Biometric Lock</Text>
                </View>
                <Switch value={isBiometricEnabled} onValueChange={setIsBiometricEnabled} trackColor={{ false: '#334155', true: '#22c55e' }} />
              </View>

              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
                <View style={{ backgroundColor: '#3b82f620', padding: 10, borderRadius: 12, marginRight: 15 }}>
                  <Lock size={18} color="#3b82f6" />
                </View>
                <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Change Password</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 15 }}>Privacy</Text>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 25, padding: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ backgroundColor: '#f9731620', padding: 10, borderRadius: 12, marginRight: 15 }}>
                    <Eye size={18} color="#f97316" />
                  </View>
                  <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Public Profile</Text>
                </View>
                <Switch value={isProfilePublic} onValueChange={setIsProfilePublic} trackColor={{ false: '#334155', true: '#f97316' }} />
              </View>

              <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center', padding: 16 }}>
                <View style={{ backgroundColor: '#a855f720', padding: 10, borderRadius: 12, marginRight: 15 }}>
                  <UserCheck size={18} color="#a855f7" />
                </View>
                <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Data Export</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default PrivacySecurityScreen;
