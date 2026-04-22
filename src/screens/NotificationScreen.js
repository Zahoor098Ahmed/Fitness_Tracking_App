import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, Bell, CheckCircle2, Flame, Droplet } from 'lucide-react-native';

const NotificationScreen = ({ navigation }) => {
  const notifications = [
    { id: '1', title: 'Goal Reached!', message: 'You completed your 10,000 steps goal today.', time: '2h ago', icon: CheckCircle2, color: '#22c55e' },
    { id: '2', title: 'Hydration Alert', message: 'Time to drink some water. Keep it up!', time: '4h ago', icon: Droplet, color: '#3b82f6' },
    { id: '3', title: 'Workout Reminder', message: 'Ready for your afternoon yoga session?', time: 'Yesterday', icon: Flame, color: '#ef4444' },
  ];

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
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>Notifications</Text>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 24 }}>
          {notifications.map((notif) => (
            <TouchableOpacity 
              key={notif.id}
              style={{
                backgroundColor: 'rgba(255,255,255,0.05)',
                padding: 20,
                borderRadius: 25,
                marginBottom: 15,
                flexDirection: 'row',
                alignItems: 'center',
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.1)'
              }}
            >
              <View style={{ backgroundColor: notif.color + '20', padding: 12, borderRadius: 15, marginRight: 15 }}>
                <notif.icon size={24} color={notif.color} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={{ color: 'white', fontSize: 16, fontWeight: '900' }}>{notif.title}</Text>
                  <Text style={{ color: '#64748b', fontSize: 12, fontWeight: 'bold' }}>{notif.time}</Text>
                </View>
                <Text style={{ color: '#94a3b8', fontSize: 14, marginTop: 4, fontWeight: '500' }}>{notif.message}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default NotificationScreen;
