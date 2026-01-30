import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

const Calculator = () => {
  const [display, setDisplay] = useState('');

  const handlePress = (value: string) => {
    setDisplay(prev => prev + value);
  };

  const calculateResult = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay('Error');
    }
  };

  const clearDisplay = () => {
    setDisplay('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.display}>{display || '0'}</Text>

      <View style={styles.row}>
        <CalcButton label="7" onPress={() => handlePress('7')} />
        <CalcButton label="8" onPress={() => handlePress('8')} />
        <CalcButton label="9" onPress={() => handlePress('9')} />
        <CalcButton label="÷" onPress={() => handlePress('/')} />
      </View>

      <View style={styles.row}>
        <CalcButton label="4" onPress={() => handlePress('4')} />
        <CalcButton label="5" onPress={() => handlePress('5')} />
        <CalcButton label="6" onPress={() => handlePress('6')} />
        <CalcButton label="×" onPress={() => handlePress('*')} />
      </View>

      <View style={styles.row}>
        <CalcButton label="1" onPress={() => handlePress('1')} />
        <CalcButton label="2" onPress={() => handlePress('2')} />
        <CalcButton label="3" onPress={() => handlePress('3')} />
        <CalcButton label="−" onPress={() => handlePress('-')} />
      </View>

      <View style={styles.row}>
        <CalcButton label="C" onPress={clearDisplay} />
        <CalcButton label="0" onPress={() => handlePress('0')} />
        <CalcButton label="=" onPress={calculateResult} />
        <CalcButton label="+" onPress={() => handlePress('+')} />
      </View>
    </View>
  );
};

const CalcButton = ({ label, onPress }: { label: string; onPress: () => void }) => (
  <Pressable style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 16,
  },
  display: {
    fontSize: 32,
    textAlign: 'right',
    marginBottom: 20,
    padding: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  button: {
    width: '22%',
    padding: 16,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default Calculator;
