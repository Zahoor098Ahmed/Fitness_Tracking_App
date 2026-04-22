import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { User, Settings, Bell, Shield, LogOut, ChevronRight, Camera } from 'lucide-react-native';

import { useExercises } from '../context/ExerciseContext';

const ProfileScreen = ({ navigation }) => {
  const { userProfile } = useExercises();
  
  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1, padding: 24 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Profile</Text>
            <TouchableOpacity 
              onPress={() => navigation.navigate('Settings')}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <Settings size={20} color="white" />
            </TouchableOpacity>
          </View>

          <View style={{ alignItems: 'center', marginTop: 30 }}>
            <View style={{ position: 'relative' }}>
              <Image 
                source={{ uri: userProfile.avatar }}
                style={{ width: 120, height: 120, borderRadius: 60, borderWidth: 4, borderColor: '#3b82f6', backgroundColor: 'rgba(255,255,255,0.1)' }}
              />
              <TouchableOpacity style={{ position: 'absolute', bottom: 0, right: 0, backgroundColor: '#3b82f6', padding: 8, borderRadius: 20, borderWidth: 3, borderColor: '#1e293b' }}>
                <Camera size={16} color="white" />
              </TouchableOpacity>
            </View>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '900', marginTop: 15 }}>{userProfile.name}</Text>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Pro Athlete</Text>
          </View>

          <View style={{ marginTop: 40 }}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginBottom: 15 }}>Personal Info</Text>
            {[
              { label: 'Weight', value: userProfile.weight },
              { label: 'Height', value: userProfile.height },
              { label: 'Age', value: userProfile.dob },
            ].map((info, i) => (
              <View key={i} style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 20, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
                <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>{info.label}</Text>
                <Text style={{ color: 'white', fontWeight: '900' }}>{info.value}</Text>
              </View>
            ))}
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginBottom: 15 }}>Account</Text>
            {[
              { icon: Bell, label: 'Notifications', color: '#3b82f6', route: 'Notifications' },
              { icon: Shield, label: 'Privacy & Security', color: '#22c55e', route: 'PrivacySecurity' },
              { icon: User, label: 'Personal Details', color: '#f97316', route: 'PersonalDetails' },
            ].map((item, i) => (
              <TouchableOpacity 
                key={i}
                onPress={() => navigation.navigate(item.route)}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  padding: 16,
                  borderRadius: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 10,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <View style={{ backgroundColor: item.color + '20', padding: 10, borderRadius: 12, marginRight: 15 }}>
                  <item.icon size={18} color={item.color} />
                </View>
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '900', flex: 1 }}>{item.label}</Text>
                <ChevronRight size={18} color="#64748b" />
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity 
            style={{
              marginTop: 30,
              backgroundColor: 'rgba(239,68,68,0.1)',
              padding: 18,
              borderRadius: 20,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: 'rgba(239,68,68,0.2)',
              marginBottom: 100
            }}
          >
            <LogOut size={20} color="#ef4444" />
            <Text style={{ color: '#ef4444', fontWeight: '900', fontSize: 16, marginLeft: 10 }}>Log Out</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ProfileScreen;
