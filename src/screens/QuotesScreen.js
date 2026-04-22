import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import axios from 'axios';
import { Quote, RefreshCcw, Sparkles } from 'lucide-react-native';

const QuotesScreen = () => {
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchQuotes = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/quotes?limit=10');
      setQuotes(response.data.quotes);
    } catch (error) {
      setQuotes([
        { id: 1, quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { id: 2, quote: "Don't count the days, make the days count.", author: "Muhammad Ali" }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
  }, []);

  const renderItem = ({ item, index }) => {
    return (
      <View 
        style={{
          backgroundColor: 'rgba(255,255,255,0.1)',
          margin: 12,
          padding: 24,
          borderRadius: 35,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.1)',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.5,
          shadowRadius: 20,
          elevation: 5,
        }}
      >
        <Quote size={24} color="#3b82f6" style={{ marginBottom: 12, opacity: 0.5 }} />
        <Text style={{ color: 'white', fontSize: 20, fontWeight: '900', fontStyle: 'italic', lineHeight: 28 }}>"{item.quote}"</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 16 }}>
          <View style={{ height: 1, width: 24, backgroundColor: '#3b82f6', marginRight: 8 }} />
          <Text style={{ color: '#3b82f6', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase', letterSpacing: 2 }}>{item.author}</Text>
        </View>
      </View>
    );
  };

  return (
    <LinearGradient 
      colors={['#0f172a', '#1e293b']} 
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ padding: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: 'white', fontSize: 32, fontWeight: '900', letterSpacing: -1 }}>Daily Vibes</Text>
          <TouchableOpacity 
            onPress={fetchQuotes}
            style={{ backgroundColor: '#2563eb', padding: 12, borderRadius: 16, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10 }}
          >
            <RefreshCcw size={20} color="white" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#3b82f6" />
            <Text style={{ color: '#64748b', marginTop: 16, fontWeight: 'bold' }}>Fetching Energy...</Text>
          </View>
        ) : (
          <FlatList
            data={quotes}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={{ paddingBottom: 120 }}
            ListHeaderComponent={
              <View style={{ padding: 24, alignItems: 'center' }}>
                <Sparkles size={40} color="#3b82f6" />
                <Text style={{ color: '#64748b', textAlign: 'center', marginTop: 16, fontWeight: '500', textTransform: 'uppercase', letterSpacing: 3 }}>Stay Hungry, Stay Foolish</Text>
              </View>
            }
          />
        )}
      </SafeAreaView>
    </LinearGradient>
  );
};

export default QuotesScreen;
