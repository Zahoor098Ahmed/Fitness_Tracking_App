import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Bell, Moon, Smartphone, Globe, Info } from 'lucide-react-native';

import { useExercises } from '../context/ExerciseContext';
import { Image } from 'react-native';

const SettingsScreen = ({ navigation }) => {
  const { userProfile } = useExercises();
  const [isDarkMode, setIsDarkMode] = React.useState(true);
  const [isNotificationsEnabled, setIsNotificationsEnabled] = React.useState(true);

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 15, marginRight: 15 }}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>Settings</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ color: 'white', marginRight: 10, fontWeight: 'bold' }}>{userProfile.name.split(' ')[0]}</Text>
            <Image 
              source={{ uri: userProfile.avatar }}
              style={{ width: 40, height: 40, borderRadius: 20, borderWidth: 1, borderColor: '#3b82f6' }}
            />
          </View>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 24 }}>
          <View style={{ marginTop: 20 }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 15 }}>Preferences</Text>
            
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 25, padding: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ backgroundColor: '#3b82f620', padding: 10, borderRadius: 12, marginRight: 15 }}>
                    <Moon size={18} color="#3b82f6" />
                  </View>
                  <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Dark Mode</Text>
                </View>
                <Switch value={isDarkMode} onValueChange={setIsDarkMode} trackColor={{ false: '#334155', true: '#3b82f6' }} />
              </View>

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <View style={{ backgroundColor: '#f9731620', padding: 10, borderRadius: 12, marginRight: 15 }}>
                    <Bell size={18} color="#f97316" />
                  </View>
                  <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>Push Notifications</Text>
                </View>
                <Switch value={isNotificationsEnabled} onValueChange={setIsNotificationsEnabled} trackColor={{ false: '#334155', true: '#3b82f6' }} />
              </View>
            </View>
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 15 }}>App Info</Text>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 25, padding: 8 }}>
              {[
                { icon: Globe, label: 'Language', value: 'English', color: '#22c55e' },
                { icon: Smartphone, label: 'App Version', value: '2.0.0', color: '#a855f7' },
                { icon: Info, label: 'Terms of Service', value: '', color: '#3b82f6' },
              ].map((item, i) => (
                <TouchableOpacity key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: i === 2 ? 0 : 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <View style={{ backgroundColor: item.color + '20', padding: 10, borderRadius: 12, marginRight: 15 }}>
                      <item.icon size={18} color={item.color} />
                    </View>
                    <Text style={{ color: 'white', fontWeight: '900', fontSize: 16 }}>{item.label}</Text>
                  </View>
                  <Text style={{ color: '#64748b', fontWeight: 'bold' }}>{item.value}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default SettingsScreen;
