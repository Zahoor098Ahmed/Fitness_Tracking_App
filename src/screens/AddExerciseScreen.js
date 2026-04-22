import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useExercises } from '../context/ExerciseContext';
import { ArrowLeft, Save, Sparkles, Image as ImageIcon } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const AddExerciseScreen = ({ navigation }) => {
  const { addExercise } = useExercises();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Strength');

  const categories = ['Strength', 'Cardio', 'Yoga', 'HIIT'];

  const handleSave = () => {
    if (!name || !description) {
      Alert.alert('Missing Vibes', 'Please fill in Name and Description to continue.');
      return;
    }

    addExercise({
      name,
      description,
      category,
      image: image || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=500',
      duration: '15 min',
      calories: '200 kcal'
    });
    
    navigation.goBack();
  };

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <View style={{ padding: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '900', letterSpacing: -1 }}>New Skill</Text>
            <View style={{ width: 56 }} /> 
          </View>

          <ScrollView style={{ paddingHorizontal: 24 }} showsVerticalScrollIndicator={false}>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 32, borderRadius: 40, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.5, shadowRadius: 30, marginTop: 16 }}>
              <View style={{ alignItems: 'center', marginBottom: 32 }}>
                <View style={{ backgroundColor: 'rgba(59,130,246,0.2)', padding: 24, borderRadius: 99 }}>
                  <Sparkles size={40} color="#3b82f6" />
                </View>
                <Text style={{ color: 'white', textAlign: 'center', marginTop: 16, fontWeight: '900', fontSize: 20 }}>Create Custom Workout</Text>
              </View>

              <View style={{ marginBottom: 24 }}>
                <Text style={{ color: '#60a5fa', fontWeight: '900', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8, marginLeft: 8 }}>Category</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  {categories.map((cat) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() => setCategory(cat)}
                      style={{
                        backgroundColor: category === cat ? '#3b82f6' : 'rgba(255,255,255,0.05)',
                        paddingHorizontal: 20,
                        paddingVertical: 12,
                        borderRadius: 20,
                        marginRight: 10,
                        borderWidth: 1,
                        borderColor: category === cat ? '#3b82f6' : 'rgba(255,255,255,0.1)',
                      }}
                    >
                      <Text style={{ color: category === cat ? 'white' : '#94a3b8', fontWeight: 'bold' }}>{cat}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={{ marginBottom: 24 }}>
                <Text style={{ color: '#60a5fa', fontWeight: '900', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8, marginLeft: 8 }}>Workout Name</Text>
                <TextInput
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', padding: 20, borderRadius: 24, color: 'white', fontWeight: 'bold', fontSize: 18 }}
                  placeholder="e.g. Diamond Pushups"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={{ marginBottom: 24 }}>
                <Text style={{ color: '#60a5fa', fontWeight: '900', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8, marginLeft: 8 }}>The Mission</Text>
                <TextInput
                  style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', padding: 20, borderRadius: 24, color: 'white', fontWeight: 'bold', fontSize: 18, height: 128 }}
                  placeholder="What's the plan?"
                  placeholderTextColor="rgba(255,255,255,0.2)"
                  multiline
                  textAlignVertical="top"
                  value={description}
                  onChangeText={setDescription}
                />
              </View>

              <View style={{ marginBottom: 40 }}>
                <Text style={{ color: '#60a5fa', fontWeight: '900', fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 8, marginLeft: 8 }}>Visuals (URL)</Text>
                <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 24, paddingHorizontal: 20 }}>
                  <ImageIcon size={20} color="rgba(255,255,255,0.3)" />
                  <TextInput
                    style={{ flex: 1, padding: 20, color: 'white', fontWeight: 'bold', fontSize: 18 }}
                    placeholder="https://..."
                    placeholderTextColor="rgba(255,255,255,0.2)"
                    value={image}
                    onChangeText={setImage}
                  />
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.8}
                style={{ backgroundColor: '#2563eb', padding: 24, borderRadius: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 10 }}
                onPress={handleSave}
              >
                <Save size={24} color="white" style={{ marginRight: 12 }} />
                <Text style={{ color: 'white', textAlign: 'center', fontWeight: '900', fontSize: 20, letterSpacing: -0.5 }}>SAVE WORKOUT</Text>
              </TouchableOpacity>
            </View>
            <View style={{ height: 80 }} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AddExerciseScreen;
