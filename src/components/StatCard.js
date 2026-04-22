import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const StatCard = ({ title, value, unit, icon: Icon, color }) => {
  return (
    <View style={{ 
      backgroundColor: 'rgba(255,255,255,0.05)', 
      padding: 20, 
      borderRadius: 24, 
      borderWidth: 1, 
      borderColor: 'rgba(255,255,255,0.1)',
      width: '100%',
      marginBottom: 15,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.3,
      shadowRadius: 20,
      elevation: 5
    }}>
      <View style={{ 
        backgroundColor: color + '20', 
        padding: 10, 
        borderRadius: 15, 
        alignSelf: 'flex-start',
        marginBottom: 12 
      }}>
        <Icon size={20} color={color} />
      </View>
      <Text style={{ color: '#94a3b8', fontSize: 12, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 1 }}>{title}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', marginTop: 4 }}>
        <Text style={{ color: 'white', fontSize: 24, fontWeight: '900' }}>{value}</Text>
        <Text style={{ color: '#64748b', fontSize: 12, marginLeft: 4, fontWeight: 'bold' }}>{unit}</Text>
      </View>
    </View>
  );
};

export default StatCard;
