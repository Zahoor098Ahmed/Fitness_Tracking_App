import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft, User, Mail, Phone, Calendar, Ruler, Weight } from 'lucide-react-native';

import { useExercises } from '../context/ExerciseContext';

const PersonalDetailsScreen = ({ navigation }) => {
  const { userProfile, updateProfile } = useExercises();
  const [name, setName] = React.useState(userProfile.name);
  const [email, setEmail] = React.useState(userProfile.email);
  const [phone, setPhone] = React.useState(userProfile.phone);
  const [dob, setDob] = React.useState(userProfile.dob);
  const [height, setHeight] = React.useState(userProfile.height);
  const [weight, setWeight] = React.useState(userProfile.weight);

  const handleSave = () => {
    updateProfile({ name, email, phone, dob, height, weight });
    navigation.goBack();
  };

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
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>Personal Details</Text>
        </View>

        <ScrollView style={{ flex: 1, paddingHorizontal: 24 }}>
          <View style={{ marginTop: 20 }}>
            {[
              { icon: User, label: 'Full Name', value: name, setter: setName },
              { icon: Mail, label: 'Email', value: email, setter: setEmail },
              { icon: Phone, label: 'Phone', value: phone, setter: setPhone },
              { icon: Calendar, label: 'Date of Birth', value: dob, setter: setDob },
              { icon: Ruler, label: 'Height', value: height, setter: setHeight },
              { icon: Weight, label: 'Weight', value: weight, setter: setWeight },
            ].map((item, i) => (
              <View key={i} style={{ marginBottom: 20 }}>
                <Text style={{ color: '#94a3b8', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase', marginBottom: 8, marginLeft: 5 }}>{item.label}</Text>
                <View style={{ 
                  flexDirection: 'row', 
                  alignItems: 'center', 
                  backgroundColor: 'rgba(255,255,255,0.05)', 
                  borderRadius: 20, 
                  paddingHorizontal: 15, 
                  borderWidth: 1, 
                  borderColor: 'rgba(255,255,255,0.1)' 
                }}>
                  <item.icon size={20} color="#3b82f6" />
                  <TextInput 
                    value={item.value}
                    onChangeText={item.setter}
                    style={{ flex: 1, paddingVertical: 15, paddingHorizontal: 10, color: 'white', fontWeight: 'bold' }}
                  />
                </View>
              </View>
            ))}
          </View>

          <TouchableOpacity 
            onPress={handleSave}
            style={{
              marginTop: 10,
              backgroundColor: '#3b82f6',
              padding: 20,
              borderRadius: 20,
              alignItems: 'center',
              shadowColor: '#3b82f6',
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.5,
              shadowRadius: 20,
              elevation: 5,
              marginBottom: 50
            }}
          >
            <Text style={{ color: 'white', fontWeight: '900', fontSize: 18 }}>Save Changes</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default PersonalDetailsScreen;
