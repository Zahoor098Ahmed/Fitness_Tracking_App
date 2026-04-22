import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Utensils, Plus, Search, PieChart, Trash2 } from 'lucide-react-native';
import ProgressBar from '../components/ProgressBar';

const CaloriesTrackerScreen = () => {
  const [consumed, setConsumed] = useState(1450);
  const target = 2200;

  const foodLog = [
    { id: '1', name: 'Oatmeal with Blueberries', kcal: 350, time: 'Breakfast' },
    { id: '2', name: 'Grilled Chicken Salad', kcal: 450, time: 'Lunch' },
    { id: '3', name: 'Protein Shake', kcal: 150, time: 'Snack' },
    { id: '4', name: 'Salmon and Quinoa', kcal: 500, time: 'Dinner' },
  ];

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1, padding: 24 }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Nutrition</Text>
          
          <View style={{ marginTop: 30, backgroundColor: 'rgba(255,255,255,0.05)', padding: 24, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <View>
                <Text style={{ color: '#94a3b8', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' }}>Remaining</Text>
                <Text style={{ color: 'white', fontSize: 36, fontWeight: '900' }}>{target - consumed}</Text>
                <Text style={{ color: '#94a3b8', fontWeight: 'bold' }}>kcal</Text>
              </View>
              <PieChart size={60} color="#3b82f6" strokeWidth={2.5} />
            </View>
            <ProgressBar progress={consumed} target={target} label="Daily Intake" color="#ef4444" />
          </View>

          <View style={{ marginTop: 30, flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, paddingHorizontal: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
            <Search size={20} color="#64748b" />
            <TextInput 
              placeholder="Search food to add..." 
              placeholderTextColor="#64748b"
              style={{ flex: 1, paddingVertical: 15, paddingHorizontal: 10, color: 'white', fontWeight: 'bold' }}
            />
            <TouchableOpacity style={{ backgroundColor: '#3b82f6', padding: 8, borderRadius: 12 }}>
              <Plus size={18} color="white" />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 30 }}>
            <Text style={{ color: 'white', fontSize: 20, fontWeight: '900', marginBottom: 15 }}>Today's Meals</Text>
            {foodLog.map((food) => (
              <View 
                key={food.id}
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
                <View style={{ backgroundColor: 'rgba(239,68,68,0.1)', padding: 12, borderRadius: 15, marginRight: 15 }}>
                  <Utensils size={20} color="#ef4444" />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ color: 'white', fontSize: 16, fontWeight: '900' }}>{food.name}</Text>
                  <Text style={{ color: '#94a3b8', fontSize: 12, fontWeight: 'bold' }}>{food.time}</Text>
                </View>
                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={{ color: 'white', fontSize: 16, fontWeight: '900' }}>{food.kcal} kcal</Text>
                  <TouchableOpacity>
                    <Trash2 size={14} color="#64748b" style={{ marginTop: 4 }} />
                  </TouchableOpacity>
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

export default CaloriesTrackerScreen;
