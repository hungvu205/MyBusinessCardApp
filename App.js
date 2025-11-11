import React from 'react';
import { StyleSheet, Text, View, Image, Linking, TouchableOpacity, Platform } from 'react-native';

const MyBusinessCard = () => {
  const name = "Vũ Văn Hùng";
  const title = "Sinh viên";
  const email = "vana@example.com";
  const phone = "+84 987 654 321";
  const avatarUrl = 'https://via.placeholder.com/100'; // Thay bằng URL ảnh đại diện của bạn

  const handlePressEmail = () => {
    Linking.openURL(`mailto:${email}`);
  };

  const handlePressPhone = () => {
    Linking.openURL(`tel:${phone.replace(/\s/g, '')}`); // Xóa khoảng trắng để gọi điện
  };

  return (
    <View style={styles.container}>
      {/* Khung Card chính */}
      <View style={styles.card}>
        {/* Ảnh đại diện */}
        <Image
          style={styles.avatar}
          source={{ uri: avatarUrl }}
        />

        {/* Thông tin cá nhân */}
        <View style={styles.infoContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.title}>{title}</Text>
          
          <View style={styles.separator} />
          
          {/* Email */}
          <TouchableOpacity onPress={handlePressEmail} style={styles.contactItem}>
            <Text style={styles.contactLabel}>Email:</Text>
            <Text style={styles.contactValue}>{email}</Text>
          </TouchableOpacity>
          
          {/* Số điện thoại */}
          <TouchableOpacity onPress={handlePressPhone} style={styles.contactItem}>
            <Text style={styles.contactLabel}>SĐT:</Text>
            <Text style={styles.contactValue}>{phone}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0', // Màu nền tổng thể
  },
  
  // Style cho Card (Bo góc và Đổ bóng)
  card: {
    width: 300,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 15, // Bo góc
    
    // Đổ bóng cho Android (elevation)
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 10,
      },
    }),
  },
  
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50, // Làm tròn 50% để tạo hình tròn
    alignSelf: 'center',
    marginBottom: 15,
    borderWidth: 3,
    borderColor: '#4a90e2', // Màu viền ảnh
  },
  
  infoContainer: {
    alignItems: 'center',
  },
  
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  
  title: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  
  separator: {
    height: 1,
    width: '80%',
    backgroundColor: '#e0e0e0',
    marginVertical: 10,
  },

  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
  },
  
  contactLabel: {
    fontWeight: 'bold',
    marginRight: 5,
    color: '#4a90e2',
  },
  
  contactValue: {
    color: '#333',
  },
});

export default MyBusinessCard;