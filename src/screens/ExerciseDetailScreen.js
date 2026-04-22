import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExercises } from '../context/ExerciseContext';
import { ArrowLeft, CheckCircle2, Circle, Zap, ShieldCheck } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const ExerciseDetailScreen = ({ route, navigation }) => {
  const { exercise } = route.params;
  const { toggleComplete, exercises } = useExercises();
  
  const currentExercise = exercises.find(ex => ex.id === exercise.id) || exercise;

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }}>
          <View style={{ position: 'relative' }}>
            <Image
              source={{ uri: currentExercise.image || 'https://via.placeholder.com/400' }}
              style={{ width: '100%', height: 450 }}
              resizeMode="cover"
            />
            <LinearGradient
              colors={['rgba(15,23,42,0.8)', 'transparent', 'rgba(15,23,42,1)']}
              style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
            />
            <TouchableOpacity
              style={{ position: 'absolute', top: 24, left: 24, backgroundColor: 'rgba(255,255,255,0.2)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' }}
              onPress={() => navigation.goBack()}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            
            <View style={{ position: 'absolute', bottom: 40, left: 32, right: 32 }}>
              <View style={{ backgroundColor: '#2563eb', alignSelf: 'flex-start', paddingHorizontal: 16, paddingVertical: 4, borderRadius: 99, marginBottom: 12, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20 }}>
                <Text style={{ color: 'white', fontWeight: '900', fontSize: 12, textTransform: 'uppercase', letterSpacing: 2 }}>{currentExercise.category || 'Training Mode'}</Text>
              </View>
              <Text style={{ color: 'white', fontSize: 48, fontWeight: '900', letterSpacing: -2, lineHeight: 50 }}>{currentExercise.name}</Text>
              <View style={{ flexDirection: 'row', marginTop: 15 }}>
                <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginRight: 10 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 12 }}>{currentExercise.duration || '15 min'}</Text>
                </View>
                <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 12 }}>{currentExercise.calories || '200 kcal'}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={{ paddingHorizontal: 32, paddingTop: 16, paddingBottom: 48 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginRight: 16 }}>
                  <Zap size={24} color="#3b82f6" />
                </View>
                <View>
                  <Text style={{ color: '#94a3b8', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' }}>Intensity</Text>
                  <Text style={{ color: 'white', fontWeight: '900', fontSize: 18 }}>HARDCORE</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => toggleComplete(currentExercise.id)}
                style={{ padding: 24, borderRadius: 35, shadowColor: currentExercise.completed ? '#22c55e' : '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 10, backgroundColor: currentExercise.completed ? '#22c55e' : 'rgba(255,255,255,0.1)', borderWidth: currentExercise.completed ? 0 : 1, borderColor: 'rgba(255,255,255,0.1)' }}
              >
                {currentExercise.completed ? (
                  <ShieldCheck size={32} color="white" />
                ) : (
                  <Circle size={32} color="white" />
                )}
              </TouchableOpacity>
            </View>

            <Text style={{ color: 'white', fontSize: 24, fontWeight: '900', marginBottom: 16, letterSpacing: -0.5 }}>The Lowdown</Text>
            <Text style={{ color: '#cbd5e1', fontSize: 18, lineHeight: 28, fontWeight: '500' }}>
              {currentExercise.description}
            </Text>

            <View style={{ marginTop: 40, backgroundColor: 'rgba(255,255,255,0.05)', padding: 32, borderRadius: 40, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 }}>
              <Text style={{ color: '#60a5fa', fontWeight: '900', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8 }}>Current Status</Text>
              <Text style={{ fontSize: 28, fontWeight: '900', letterSpacing: -0.5, color: currentExercise.completed ? "#22c55e" : "rgba(255,255,255,0.2)" }}>
                {currentExercise.completed ? "MISSION ACCOMPLISHED" : "READY TO CRUSH?"}
              </Text>
              {!currentExercise.completed && (
                <TouchableOpacity 
                  onPress={() => toggleComplete(currentExercise.id)}
                  style={{ marginTop: 24, backgroundColor: '#2563eb', paddingVertical: 20, borderRadius: 24, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 10 }}
                >
                  <Text style={{ color: 'white', textAlign: 'center', fontWeight: '900', fontSize: 18, letterSpacing: 2 }}>START WORKOUT</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ExerciseDetailScreen;
