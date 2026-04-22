import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Droplet, Plus, Minus, History } from 'lucide-react-native';
import ProgressBar from '../components/ProgressBar';

const WaterTrackerScreen = () => {
  const [glasses, setGlasses] = useState(5);
  const target = 10;

  const addGlass = () => setGlasses(prev => prev + 1);
  const removeGlass = () => setGlasses(prev => Math.max(0, prev - 1));

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1, padding: 24 }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Hydration</Text>
          
          <View style={{ alignItems: 'center', marginTop: 40, marginBottom: 40 }}>
            <LinearGradient
              colors={['#3b82f6', '#2563eb']}
              style={{
                width: 200,
                height: 200,
                borderRadius: 100,
                justifyContent: 'center',
                alignItems: 'center',
                shadowColor: '#3b82f6',
                shadowOffset: { width: 0, height: 10 },
                shadowOpacity: 0.5,
                shadowRadius: 20,
                elevation: 10,
              }}
            >
              <Droplet size={60} color="white" fill="white" />
              <Text style={{ color: 'white', fontSize: 40, fontWeight: '900', marginTop: 10 }}>{glasses * 250}</Text>
              <Text style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 'bold' }}>mL Total</Text>
            </LinearGradient>
          </View>

          <ProgressBar 
            progress={glasses} 
            target={target} 
            label="Daily Goal" 
            color="#3b82f6" 
          />

          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
            <TouchableOpacity 
              onPress={removeGlass}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 20, marginRight: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <Minus size={24} color="white" />
            </TouchableOpacity>
            
            <View style={{ alignItems: 'center' }}>
              <Text style={{ color: 'white', fontSize: 30, fontWeight: '900' }}>{glasses}</Text>
              <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>Glasses</Text>
            </View>

            <TouchableOpacity 
              onPress={addGlass}
              style={{ backgroundColor: '#3b82f6', padding: 20, borderRadius: 20, marginLeft: 20, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 5 }}
            >
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 40, backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 25, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 15 }}>
              <History size={20} color="#3b82f6" />
              <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginLeft: 10 }}>Today's Log</Text>
            </View>
            {[
              { time: '08:30 AM', amount: '250mL' },
              { time: '10:15 AM', amount: '250mL' },
              { time: '12:00 PM', amount: '500mL' },
              { time: '02:45 PM', amount: '250mL' },
            ].map((log, i) => (
              <View key={i} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: i === 3 ? 0 : 1, borderBottomColor: 'rgba(255,255,255,0.05)' }}>
                <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>{log.time}</Text>
                <Text style={{ color: 'white', fontWeight: '900' }}>{log.amount}</Text>
              </View>
            ))}
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default WaterTrackerScreen;
