import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Info, Github, Globe, Heart, Settings, ArrowLeft } from 'lucide-react-native';

const AboutScreen = ({ navigation }) => {
  const openLink = (url) => {
    Linking.openURL(url).catch((err) => console.error("Couldn't load page", err));
  };

  return (
    <LinearGradient colors={['#0f172a', '#1e293b']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={{ padding: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <TouchableOpacity 
              onPress={() => navigation.goBack()}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 15, marginRight: 15 }}
            >
              <ArrowLeft size={24} color="white" />
            </TouchableOpacity>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>About</Text>
          </View>
          <TouchableOpacity 
            onPress={() => navigation.navigate('Settings')}
            style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <Settings size={20} color="white" />
          </TouchableOpacity>
        </View>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <View style={{ 
              width: 96, 
              height: 96, 
              backgroundColor: '#3b82f6', 
              borderRadius: 24, 
              alignItems: 'center', 
              justifyContent: 'center', 
              shadowColor: '#3b82f6', 
              shadowOffset: { width: 0, height: 10 }, 
              shadowOpacity: 0.5, 
              shadowRadius: 15, 
              elevation: 10,
              transform: [{ rotate: '-6deg' }] 
            }}>
              <Text style={{ color: 'white', fontSize: 36, fontWeight: '900' }}>FT</Text>
            </View>
            <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', marginTop: 24, letterSpacing: -1 }}>FitTrack VIP</Text>
            <Text style={{ color: '#60a5fa', fontWeight: 'bold', textTransform: 'uppercase', fontSize: 12, letterSpacing: 2, marginTop: 4 }}>Version 2.0.0</Text>
          </View>

          <View style={{ 
            backgroundColor: 'rgba(255,255,255,0.05)', 
            padding: 24, 
            borderRadius: 24, 
            borderWidth: 1, 
            borderColor: 'rgba(255,255,255,0.1)', 
            marginBottom: 24
          }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
              <Info size={20} color="#60a5fa" />
              <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginLeft: 8, letterSpacing: -0.5 }}>Our Mission</Text>
            </View>
            <Text style={{ color: '#cbd5e1', lineHeight: 24, fontSize: 15, fontWeight: '500' }}>
              FitTrack is designed for the next generation of fitness enthusiasts. No boring lists, just pure 3D vibes and high-performance tracking.
            </Text>
          </View>

          <View style={{ 
            backgroundColor: 'rgba(255,255,255,0.05)', 
            padding: 24, 
            borderRadius: 24, 
            borderWidth: 1, 
            borderColor: 'rgba(255,255,255,0.1)', 
            marginBottom: 24
          }}>
            <Text style={{ color: 'white', fontSize: 18, fontWeight: '900', marginBottom: 16, letterSpacing: -0.5 }}>VIP Features</Text>
            {[
              '3D Glassmorphism UI',
              'Real-time Exercise Tracking',
              'Motivational AI Quotes',
              'Custom Workout Creation'
            ].map((feature, index) => (
              <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}>
                <View style={{ width: 6, height: 6, backgroundColor: '#3b82f6', borderRadius: 3, marginRight: 12 }} />
                <Text style={{ color: '#e2e8f0', fontWeight: '600', fontSize: 14 }}>{feature}</Text>
              </View>
            ))}
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            <TouchableOpacity 
              onPress={() => openLink('https://github.com')}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center', width: '30%', elevation: 3 }}
            >
              <Github size={24} color="white" />
              <Text style={{ color: 'white', fontSize: 10, marginTop: 8, fontWeight: '900', textTransform: 'uppercase' }}>Github</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => openLink('https://expo.dev')}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center', width: '30%', elevation: 3 }}
            >
              <Globe size={24} color="white" />
              <Text style={{ color: 'white', fontSize: 10, marginTop: 8, fontWeight: '900', textTransform: 'uppercase' }}>Web</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => openLink('https://paypal.com')}
              style={{ backgroundColor: 'rgba(255,255,255,0.05)', padding: 16, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center', width: '30%', elevation: 3 }}
            >
              <Heart size={24} color="#f43f5e" />
              <Text style={{ color: 'white', fontSize: 10, marginTop: 8, fontWeight: '900', textTransform: 'uppercase' }}>Donate</Text>
            </TouchableOpacity>
          </View>

          <Text style={{ textAlign: 'center', color: '#475569', marginTop: 60, marginBottom: 20, fontWeight: '700', fontSize: 12, letterSpacing: 1 }}>
            MADE WITH ⚡ BY YOUR DEV PARTNER
          </Text>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default AboutScreen;
