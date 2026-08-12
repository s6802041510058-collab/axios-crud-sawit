import api from '../utils/crud-api';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { RadioButton } from 'react-native-paper';

export default function AddPhone() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [sect, setSect] = useState('');
  const [tel, setTel] = useState('');

  const addPhone = async () => {
    if (!name.trim() || !sect.trim() || !tel.trim()) {
      if (Platform.OS === 'web') {
        alert("กรุณากรอกข้อมูลให้ครบถ้วน ✏️");
      } else {
        Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วน ✏️");
      }
      return;
    }

    const phone = {
      id: Date.now().toString(),
      name: name.trim(),
      sect: sect.trim(),
      tel: tel.trim(),
    };

    try {
      console.log("Sending data:", phone);
      const res = await api.post('phones', phone);
      console.log("Response:", res.data);
      
      setName('');
      setSect('');
      setTel('');
      
      router.back();
    } catch (err) {
      console.error("Error adding phone:", err);
      if (Platform.OS === 'web') {
        alert("ไม่สามารถเพิ่มข้อมูลได้ เช็กว่าเปิด json-server หรือยัง 🌐");
      } else {
        Alert.alert("ผิดพลาด", "ไม่สามารถเพิ่มข้อมูลได้ กรุณาลองใหม่อีกครั้ง 🌐");
      }
    }
  };

  return (
    <View style={styles.form}>
      {/* 🌟 ☁️ 🫧 Background Elements */}
      <View style={styles.bgContainer} pointerEvents="none">
        <Text style={[styles.bgItem, { top: '5%', left: '8%', fontSize: 28 }]}>☁️</Text>
        <Text style={[styles.bgItem, { top: '10%', right: '10%', fontSize: 20 }]}>✨</Text>
        <Text style={[styles.bgItem, { top: '20%', right: '6%', fontSize: 26 }]}>🫧</Text>
        <Text style={[styles.bgItem, { top: '32%', left: '5%', fontSize: 22 }]}>⭐</Text>
        <Text style={[styles.bgItem, { top: '45%', right: '8%', fontSize: 30 }]}>☁️</Text>
        <Text style={[styles.bgItem, { top: '60%', left: '8%', fontSize: 26 }]}>🫧</Text>
        <Text style={[styles.bgItem, { top: '75%', right: '12%', fontSize: 24 }]}>⭐</Text>
        <Text style={[styles.bgItem, { top: '85%', left: '12%', fontSize: 32 }]}>☁️</Text>
        <Text style={[styles.bgItem, { top: '92%', right: '6%', fontSize: 22 }]}>🫧</Text>
      </View>

      <Text style={styles.title}>Add New Phone 📱</Text>

      <View style={styles.glassCard}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Name 👤</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Your Name"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Section 🏢</Text>
          <RadioButton.Group value={sect} onValueChange={(value) => setSect(value)}>
            <View style={styles.radioGroup}>
              <TouchableOpacity style={styles.radioOption} onPress={() => setSect('CED')}>
                <RadioButton value="CED" color="#6A5ACD" />
                <Text style={styles.radioText}>CED</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.radioOption} onPress={() => setSect('TCT')}>
                <RadioButton value="TCT" color="#6A5ACD" />
                <Text style={styles.radioText}>TCT</Text>
              </TouchableOpacity>
            </View>
          </RadioButton.Group>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Tel 📞</Text>
          <TextInput
            style={styles.input}
            value={tel}
            onChangeText={setTel}
            placeholder="Phone No."
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />
        </View>
      </View>

      <View style={styles.buttonGroup}>
        <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.addButton} onPress={addPhone}>
          <Text style={styles.addButtonText}>+ Add Phone</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 50 : 30,
    position: 'relative',
  },
  bgContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  bgItem: {
    position: 'absolute',
    opacity: 0.55,
  },
  title: {
    textAlign: 'center',
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5D4F99',
    marginTop: 10,
    marginBottom: 25,
    letterSpacing: 0.5,
    zIndex: 1,
  },
  glassCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: "#6A5ACD",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
    zIndex: 1,
  },
  fieldGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    fontSize: 15,
    width: 90,
    color: '#4B0082',
  },
  input: {
    flex: 1,
    height: 45,
    borderColor: 'rgba(220, 208, 255, 0.8)',
    borderWidth: 1.5,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    color: '#333',
    fontSize: 15,
  },
  radioGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    paddingRight: 10,
    borderRadius: 10,
  },
  radioText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 30,
    gap: 15,
    zIndex: 1,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#DCD0FF',
    minWidth: 110,
  },
  cancelButtonText: {
    color: '#5D4F99',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 15,
  },
  addButton: {
    backgroundColor: '#6A5ACD',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 15,
    minWidth: 130,
    shadowColor: "#6A5ACD",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 3,
  },
  addButtonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 15,
  },
});