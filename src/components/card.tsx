import { Link } from "expo-router";
import { Alert, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import api from "../utils/crud-api";

type Phone = {
  id: string;
  name: string;
  sect: string;
  tel: string;
};

type CardProps = {
  phone: Phone;
  refresh: () => void;
};

export default function Card({ phone, refresh }: CardProps) {

  const delPhone = async (id: string) => {
    const executeDelete = async () => {
      try {
        await api.delete(`phones/${id}`);
        refresh();
      } catch (err) {
        console.log("Error deleting phone:", err);
        alert("ไม่สามารถลบข้อมูลได้");
      }
    };

    if (Platform.OS === 'web') {
      const confirmed = window.confirm(`คุณต้องการลบข้อมูลของ "${phone.name}" ใช่หรือไม่?`);
      if (confirmed) {
        await executeDelete();
      }
    } else {
      Alert.alert(
        "ยืนยันการลบ",
        `คุณต้องการลบข้อมูลของ "${phone.name}" ใช่หรือไม่?`,
        [
          { text: "ยกเลิก", style: "cancel" },
          { text: "ลบข้อมูล", style: "destructive", onPress: executeDelete },
        ],
        { cancelable: true }
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.nameText}>👤 {phone.name}</Text>
        <Text style={styles.subText}>🏢 Section: {phone.sect}</Text>
        <Text style={styles.subText}>📞 Tel: {phone.tel}</Text>
      </View>

      <View style={styles.actionGroup}>
        <Link
          href={{
            pathname: "/editPhone",
            params: { 
              id: phone.id, 
              name: phone.name,
              sect: phone.sect,
              tel: phone.tel,
            },
          }}
          push
          asChild
        >
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity 
          onPress={() => delPhone(phone.id)}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteButtonText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: "center",
    justifyContent: "space-between",
    borderRadius: 15,
    padding: 15,
    marginVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // สีขาวใสบางๆ มินิมอล
    borderWidth: 1,
    borderColor: '#DCD0FF', // ขอบม่วงพาสเทล
    // เงาสำหรับ Mobile
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    // เงาสำหรับ Android
    elevation: 2,
  },
  textContainer: {
    flex: 1,
    marginRight: 10,
  },
  nameText: {
    color: '#333',
    fontSize: 17,
    fontWeight: 'bold',
  },
  subText: {
    color: '#666',
    fontSize: 14,
    marginTop: 4,
  },
  actionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  editButton: {
    backgroundColor: '#FFD700', // สีเหลืองทอง มินิมอล
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  editButtonText: {
    color: '#333',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#FF3B30', // สีแดง มินิมอล
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
});