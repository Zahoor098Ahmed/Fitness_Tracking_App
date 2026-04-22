import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { Quote, RefreshCcw } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const MotivationalQuote = () => {
  const [quote, setQuote] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuote();
  }, []);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      const response = await axios.get('https://dummyjson.com/quotes/random');
      setQuote(response.data.quote);
      setAuthor(response.data.author);
    } catch (error) {
      setQuote('The only way to do great work is to love what you do.');
      setAuthor('Steve Jobs');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ margin: 12 }}>
      <LinearGradient
        colors={['#3b82f6', '#2563eb']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 24, borderRadius: 35, shadowColor: '#3b82f6', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 20, elevation: 10, position: 'relative', overflow: 'hidden' }}
      >
        <View style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 80 }} />
        <View style={{ position: 'absolute', bottom: -40, left: -40, width: 96, height: 96, backgroundColor: 'rgba(0,0,0,0.1)', borderRadius: 48 }} />
        
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: 12, borderRadius: 16 }}>
            <Quote size={20} color="white" />
          </View>
          <TouchableOpacity 
            onPress={fetchQuote}
            style={{ backgroundColor: 'rgba(255,255,255,0.1)', padding: 8, borderRadius: 12 }}
            disabled={loading}
          >
            <RefreshCcw size={16} color="white" style={{ opacity: loading ? 0.5 : 1 }} />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator color="white" style={{ marginVertical: 20 }} />
        ) : (
          <>
            <Text style={{ color: 'white', fontSize: 20, fontWeight: '900', fontStyle: 'italic', lineHeight: 28, letterSpacing: -0.5 }}>
              "{quote}"
            </Text>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 24 }}>
              <View style={{ height: 2, width: 32, backgroundColor: 'rgba(255,255,255,0.3)', marginRight: 12 }} />
              <Text style={{ color: '#dbeafe', fontSize: 12, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 2 }}>
                {author}
              </Text>
            </View>
          </>
        )}
      </LinearGradient>
    </View>
  );
};

export default MotivationalQuote;
