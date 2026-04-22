import React from 'react';
import { View, Text } from 'react-native';

const ProgressBar = ({ progress, label, target, color }) => {
  const percentage = Math.min(Math.max((progress / target) * 100, 0), 100);

  return (
    <View style={{ marginBottom: 20 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ color: 'white', fontWeight: '900', fontSize: 14 }}>{label}</Text>
        <Text style={{ color: '#94a3b8', fontWeight: 'bold', fontSize: 12 }}>{progress} / {target}</Text>
      </View>
      <View style={{ height: 12, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 6, overflow: 'hidden' }}>
        <View style={{ 
          height: '100%', 
          width: `${percentage}%`, 
          backgroundColor: color, 
          borderRadius: 6,
          shadowColor: color,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.5,
          shadowRadius: 10,
        }} />
      </View>
    </View>
  );
};

export default ProgressBar;
