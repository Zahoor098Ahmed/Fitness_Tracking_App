import React from 'react';
import { View, Text, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Award, Calendar, Activity } from 'lucide-react-native';

const ProgressScreen = () => {
  const weeklyData = [
    { day: 'M', value: 65 },
    { day: 'T', value: 80 },
    { day: 'W', value: 45 },
    { day: 'T', value: 90 },
    { day: 'F', value: 70 },
    { day: 'S', value: 100 },
    { day: 'S', value: 85 },
  ];

  const maxVal = 100;

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1, padding: 24 }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Progress</Text>
          
          <View style={{ marginTop: 30, backgroundColor: 'rgba(255,255,255,0.05)', padding: 24, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
              <TrendingUp size={20} color="#3b82f6" />
              <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginLeft: 10 }}>Weekly Activity</Text>
            </View>
            
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 150, paddingHorizontal: 10 }}>
              {weeklyData.map((data, i) => (
                <View key={i} style={{ alignItems: 'center', flex: 1 }}>
                  <View style={{ 
                    height: `${(data.value / maxVal) * 100}%`, 
                    width: 12, 
                    backgroundColor: data.value === 100 ? '#3b82f6' : 'rgba(59,130,246,0.3)', 
                    borderRadius: 6,
                    shadowColor: '#3b82f6',
                    shadowOpacity: data.value === 100 ? 0.5 : 0,
                    shadowRadius: 10,
                  }} />
                  <Text style={{ color: '#94a3b8', fontSize: 12, marginTop: 10, fontWeight: 'bold' }}>{data.day}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={{ marginTop: 30, flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 25, width: '48%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
              <Award size={24} color="#eab308" />
              <Text style={{ color: 'white', fontSize: 24, fontWeight: '900', marginTop: 10 }}>12</Text>
              <Text style={{ color: '#94a3b8', fontSize: 12, fontWeight: 'bold' }}>Day Streak</Text>
            </View>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 25, width: '48%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
              <Activity size={24} color="#22c55e" />
              <Text style={{ color: 'white', fontSize: 24, fontWeight: '900', marginTop: 10 }}>85%</Text>
              <Text style={{ color: '#94a3b8', fontSize: 12, fontWeight: 'bold' }}>Goal Reached</Text>
            </View>
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: 'white', fontSize: 20, fontWeight: '900', marginBottom: 15 }}>Achievements</Text>
            {[
              { title: 'Early Bird', desc: 'Workout before 7 AM', icon: Calendar, color: '#f97316' },
              { title: 'Water Master', desc: 'Hit water goal for 7 days', icon: Award, color: '#3b82f6' },
            ].map((ach, i) => (
              <View 
                key={i}
                style={{
                  backgroundColor: 'rgba(255,255,255,0.05)',
                  padding: 16,
                  borderRadius: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 12,
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.1)'
                }}
              >
                <View style={{ backgroundColor: ach.color + '20', padding: 12, borderRadius: 15, marginRight: 15 }}>
                  <ach.icon size={20} color={ach.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: 'white', fontSize: 16, fontWeight: '900' }}>{ach.title}</Text>
                  <Text style={{ color: '#94a3b8', fontSize: 12, fontWeight: 'bold' }}>{ach.desc}</Text>
                </View>
              </View>
            ))}
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ProgressScreen;
