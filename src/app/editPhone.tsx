import { useState } from "react";
import { router, useLocalSearchParams } from "expo-router";
import { Alert, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View, ScrollView } from "react-native";
import api from "../utils/crud-api";

export default function EditPhone() {
  const { id, name, sect, tel } = useLocalSearchParams();

  const [newName, setNewName] = useState(name as string || "");
  const [newSect, setNewSect] = useState(sect as string || "");
  const [newTel, setNewTel] = useState(tel as string || "");

  const updatePhone = async () => {
    if (!newName.trim() || !newSect.trim() || !newTel.trim()) {
      Alert.alert("แจ้งเตือน", "กรุณากรอกข้อมูลให้ครบถ้วน ✏️");
      return;
    }

    const phone = {
      id: id as string,
      name: newName.trim(),
      sect: newSect.trim(),
      tel: newTel.trim(),
    };

    try {
      const res = await api.put(`phones/${id}`, phone);
      console.log(res.data);
      router.back();
    } catch (err) {
      console.log("Error updating phone:", err);
      Alert.alert("ผิดพลาด", "ไม่สามารถแก้ไขข้อมูลได้ โปรดตรวจสอบ Server 🌐");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <Text style={styles.title}>Edit Contact 🔄✏️</Text>

      {/* Input Boxes แบบกระจกใส่ (Glassmorphism style) */}
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="👤 Contact Name"
          placeholderTextColor="#A9A9A9"
          style={styles.input}
          value={newName}
          onChangeText={setNewName}
        />
        <TextInput
          placeholder="🏢 Section"
          placeholderTextColor="#A9A9A9"
          style={styles.input}
          value={newSect}
          onChangeText={setNewSect}
        />
        <TextInput
          placeholder="📞 Phone Number"
          placeholderTextColor="#A9A9A9"
          style={styles.input}
          keyboardType="numeric"
          value={newTel}
          onChangeText={setNewTel}
        />
      </View>

      <View style={styles.actionGroup}>
        <TouchableOpacity onPress={() => router.back()} style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={updatePhone} style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6FA', // สีม่วงพาสเทลหลักเป็นพื้นหลัง
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    paddingHorizontal: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5D4F99',
    textAlign: 'center',
    marginVertical: 25,
    letterSpacing: 0.5,
  },
  inputContainer: {
    marginBottom: 30,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)', // สีขาวโปร่งแสง (เอฟเฟกต์กระจก)
    paddingVertical: 12,
    paddingHorizontal: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    color: '#333',
    fontSize: 16,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  actionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  saveButton: {
    backgroundColor: '#6A5ACD', // ม่วง SlateBlue
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    minWidth: 100,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)', // ใสบาง
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 20,
    minWidth: 100,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DCD0FF',
  },
  cancelButtonText: {
    color: '#5D4F99',
    fontSize: 16,
    fontWeight: '600',
  },
});