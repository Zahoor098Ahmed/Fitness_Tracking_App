import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, ScrollView } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useExercises } from '../context/ExerciseContext';
import { LinearGradient } from 'expo-linear-gradient';
import { Play, Timer, History, Flame, ChevronRight } from 'lucide-react-native';

const WorkoutScreen = ({ navigation }) => {
  const { exercises } = useExercises();
  const [activeCategory, setActiveCategory] = useState('All');
  const [showAllRecommended, setShowAllRecommended] = useState(false);
  const insets = useSafeAreaInsets();

  const categories = ['All', 'Strength', 'Cardio', 'Yoga', 'HIIT'];

  const filteredExercises = activeCategory === 'All' 
    ? exercises 
    : exercises.filter(ex => ex.category === activeCategory);

  const visibleExercises = showAllRecommended ? filteredExercises : filteredExercises.slice(0, 5);
  const listBottomPadding = 120 + insets.bottom;

  const renderWorkoutItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={{
        backgroundColor: 'rgba(255,255,255,0.05)',
        marginVertical: 8,
        padding: 16,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        flexDirection: 'row',
        alignItems: 'center',
      }}
      onPress={() => navigation.navigate('ExerciseDetail', { exercise: item })}
    >
      <Image
        source={{ uri: item.image || 'https://via.placeholder.com/150' }}
        style={{ width: 60, height: 60, borderRadius: 15, marginRight: 15 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: '900' }}>{item.name}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4 }}>
          <Timer size={12} color="#94a3b8" />
          <Text style={{ color: '#94a3b8', fontSize: 12, marginLeft: 4 }}>{item.duration || '15 min'}</Text>
          <Flame size={12} color="#ef4444" style={{ marginLeft: 12 }} />
          <Text style={{ color: '#94a3b8', fontSize: 12, marginLeft: 4 }}>{item.calories || '200 kcal'}</Text>
        </View>
      </View>
      <View style={{ backgroundColor: '#3b82f6', padding: 10, borderRadius: 50 }}>
        <Play size={16} color="white" fill="white" />
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 24, flex: 1 }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Workouts</Text>
          
          <View style={{ height: 50, marginTop: 20 }}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ alignItems: 'center', paddingRight: 20 }}
            >
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => {
                    setActiveCategory(cat);
                    setShowAllRecommended(false);
                  }}
                  style={{
                    backgroundColor: activeCategory === cat ? '#3b82f6' : 'rgba(255,255,255,0.05)',
                    paddingHorizontal: 24,
                    height: 40,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 20,
                    marginRight: 12,
                    borderWidth: 1,
                    borderColor: activeCategory === cat ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                    minWidth: 80,
                  }}
                >
                  <Text style={{ color: activeCategory === cat ? 'white' : '#94a3b8', fontWeight: '900', textTransform: 'uppercase', fontSize: 12 }}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={{ marginTop: 30 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
              <View>
                <Text style={{ color: 'white', fontSize: 20, fontWeight: '900' }}>Recommended</Text>
                <Text style={{ color: '#3b82f6', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase' }}>{filteredExercises.length} Workouts Available</Text>
              </View>
              {filteredExercises.length > 5 ? (
                <TouchableOpacity
                  style={{ flexDirection: 'row', alignItems: 'center' }}
                  onPress={() => setShowAllRecommended((prev) => !prev)}
                >
                  <Text style={{ color: '#3b82f6', fontWeight: 'bold' }}>
                    {showAllRecommended ? 'Show Less' : 'See All'}
                  </Text>
                  {!showAllRecommended ? <ChevronRight size={16} color="#3b82f6" /> : null}
                </TouchableOpacity>
              ) : null}
            </View>
            
            <FlatList
              data={visibleExercises}
              renderItem={renderWorkoutItem}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: listBottomPadding }}
            />
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default WorkoutScreen;
