import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExercises } from '../context/ExerciseContext';
import { Plus, ChevronRight, Zap, Flame, Footprints, Droplet, Target } from 'lucide-react-native';
import MotivationalQuote from '../components/MotivationalQuote';
import { LinearGradient } from 'expo-linear-gradient';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';

const HomeScreen = ({ navigation }) => {
  const { exercises, userProfile } = useExercises();

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
          <View style={{ padding: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 2, fontSize: 12 }}>Daily Dashboard</Text>
              <Text style={{ color: 'white', fontSize: 36, fontWeight: '900', letterSpacing: -1 }}>{userProfile.name.split(' ')[0]}<Text style={{ color: '#3b82f6' }}>.</Text></Text>
            </View>
            <TouchableOpacity
              style={{ backgroundColor: '#2563eb', padding: 16, borderRadius: 24, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 }}
              onPress={() => navigation.navigate('AddExercise')}
            >
              <Plus size={24} color="white" />
            </TouchableOpacity>
          </View>

          <View style={{ paddingHorizontal: 24 }}>
            <MotivationalQuote />

            <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginTop: 24 }}>
              <View style={{ width: '48%' }}>
                <StatCard title="Steps" value="8,432" unit="steps" icon={Footprints} color="#3b82f6" />
              </View>
              <TouchableOpacity 
                style={{ width: '48%' }} 
                onPress={() => navigation.navigate('CaloriesTracker')}
              >
                <StatCard title="Calories" value="1,450" unit="kcal" icon={Flame} color="#ef4444" />
              </TouchableOpacity>
              <TouchableOpacity 
                style={{ width: '48%' }} 
                onPress={() => navigation.navigate('WaterTracker')}
              >
                <StatCard title="Water" value="1.5" unit="liters" icon={Droplet} color="#0ea5e9" />
              </TouchableOpacity>
              <View style={{ width: '48%' }}>
                <StatCard title="Workouts" value="3" unit="completed" icon={Zap} color="#eab308" />
              </View>
            </View>

            <View style={{ marginTop: 24, backgroundColor: 'rgba(255,255,255,0.05)', padding: 24, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <Target size={20} color="#22c55e" />
                <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginLeft: 10 }}>Goal Completion</Text>
              </View>
              <ProgressBar progress={8432} target={10000} label="Daily Steps Goal" color="#3b82f6" />
              <ProgressBar progress={1.5} target={2.5} label="Water Intake" color="#0ea5e9" />
            </View>

            <View style={{ marginTop: 30, marginBottom: 120 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                <Text style={{ color: 'white', fontSize: 22, fontWeight: '900' }}>Recent Activity</Text>
                <TouchableOpacity onPress={() => navigation.navigate('WorkoutTab')}>
                  <Text style={{ color: '#3b82f6', fontWeight: 'bold' }}>View All</Text>
                </TouchableOpacity>
              </View>
              
              {exercises.slice(0, 3).map((item) => (
                <TouchableOpacity
                  key={item.id}
                  activeOpacity={0.8}
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    padding: 16,
                    borderRadius: 25,
                    borderWidth: 1,
                    borderColor: 'rgba(255,255,255,0.1)',
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 12,
                  }}
                  onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })}
                >
                  <Image
                    source={{ uri: item.image || 'https://via.placeholder.com/150' }}
                    style={{ width: 60, height: 60, borderRadius: 15, marginRight: 15, borderWidth: 2, borderColor: 'rgba(255,255,255,0.2)' }}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: 'white', fontSize: 18, fontWeight: '900' }}>{item.name}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 2 }}>
                      <Text style={{ color: '#3b82f6', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase', marginRight: 8 }}>{item.category || 'Workout'}</Text>
                      <Text style={{ color: '#64748b', fontSize: 12 }}>{item.completed ? 'Completed' : 'Pending'}</Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="white" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default HomeScreen;
