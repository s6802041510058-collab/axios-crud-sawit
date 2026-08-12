import { useCallback, useState } from "react";
import { Link, useFocusEffect } from "expo-router";
import { FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import api from "../utils/crud-api";
import Card from "../components/card";

export default function Page() {
  const [phones, setPhones] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const getPhones = async () => {
    try {
      setRefreshing(true);
      const res = await api.get("phones");
      console.log(res.data);
      setPhones(res.data);
    } catch (err) {
      console.log("ERROR fetching phones:", err);
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getPhones();
    }, [])
  );

  return (
    <View style={styles.container}>
      {/* 🌟 ☁️ 🫧 Background Elements (องค์ประกอบพื้นหลัง) */}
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

      <Text style={styles.title}>Student Phones 📱🎓</Text>

      {/* ปุ่ม Add Phone มินิมอล */}
      <Link href="/addPhone" push asChild>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>➕ Add New contact</Text>
        </TouchableOpacity>
      </Link>

      <FlatList
        data={phones}
        renderItem={({ item }) => <Card phone={item} refresh={getPhones} />}
        keyExtractor={(item) => item.id?.toString()}
        refreshing={refreshing}
        onRefresh={getPhones}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6FA', // พื้นหลังม่วงพาสเทล Lavender
    paddingTop: Platform.OS === 'android' ? 50 : 30,
    paddingHorizontal: 20,
    position: 'relative',
  },
  // Style สำหรับองค์ประกอบพื้นหลัง
  bgContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  bgItem: {
    position: 'absolute',
    opacity: 0.55, // ความโปร่งแสงละมุนๆ
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#5D4F99', // ม่วงเข้มมินิมอล
    textAlign: 'center',
    marginVertical: 20,
    letterSpacing: 0.5,
    zIndex: 1,
  },
  addButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // ขาวใส มินิมอล
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 20,
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    shadowColor: "#6A5ACD",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
    zIndex: 1,
  },
  addButtonText: {
    color: '#5D4F99',
    fontSize: 15,
    fontWeight: 'bold',
  },
  listContent: {
    paddingBottom: 30,
    zIndex: 1,
  },
});