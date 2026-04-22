import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExercises } from '../context/ExerciseContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Trophy, ArrowLeft, CheckCircle2 } from 'lucide-react-native';

const CompletedExercisesScreen = ({ navigation }) => {
  const { exercises } = useExercises();
  const completedList = exercises.filter(ex => ex.completed);

  const renderItem = ({ item }) => (
    <View style={{ backgroundColor: 'rgba(255,255,255,0.1)', margin: 8, padding: 16, borderRadius: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', flexDirection: 'row', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 5 }}>
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/150' }}
        style={{ width: 64, height: 64, borderRadius: 16, marginRight: 16 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', letterSpacing: -0.5 }}>{item.name}</Text>
        <Text style={{ color: '#93c5fd', fontWeight: 'bold', fontSize: 10, textTransform: 'uppercase' }}>COMPLETED</Text>
      </View>
      <View style={{ backgroundColor: 'rgba(34,197,94,0.2)', padding: 8, borderRadius: 99 }}>
        <CheckCircle2 size={24} color="#22c55e" />
      </View>
    </View>
  );

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Hall of Fame</Text>
          <View style={{ backgroundColor: '#eab308', padding: 8, borderRadius: 12, shadowColor: '#eab308', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 5 }}>
            <Trophy size={24} color="white" />
          </View>
        </View>

        <FlatList
          data={completedList}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 10, paddingBottom: 120 }}
          ListEmptyComponent={
            <View style={{ alignItems: 'center', marginTop: 80, padding: 40 }}>
              <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 32, borderRadius: 99, marginBottom: 24 }}>
                <Trophy size={60} color="rgba(255,255,255,0.1)" />
              </View>
              <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold', textAlign: 'center' }}>No Trophies Yet!</Text>
              <Text style={{ color: '#94a3b8', textAlign: 'center', marginTop: 8, fontWeight: '500' }}>Complete your first exercise to start your collection.</Text>
              <TouchableOpacity 
                onPress={() => navigation.navigate('HomeTab')}
                style={{ marginTop: 32, backgroundColor: '#2563eb', paddingHorizontal: 32, paddingVertical: 16, borderRadius: 16, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 5 }}
              >
                <Text style={{ color: 'white', fontWeight: '900' }}>START TRAINING</Text>
              </TouchableOpacity>
            </View>
          }
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default CompletedExercisesScreen;
