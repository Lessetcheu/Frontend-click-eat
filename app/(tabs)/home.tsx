import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>
          Click<Text style={styles.green}>&Eat</Text>
        </Text>
        <Text style={styles.subtitle}>
          Connecter les clients aux meilleurs restaurants 🌿
        </Text>
      </View>

      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#888" />
        <TextInput
          placeholder="Rechercher un restaurant..."
          style={styles.searchInput}
        />
      </View>

      {/* Catégories */}
      <Text style={styles.sectionTitle}>Catégories</Text>

      <View style={styles.categories}>
        {["Pizza", "Burger", "Healthy", "Africain", "Dessert"].map(
          (item, index) => (
            <TouchableOpacity key={index} style={styles.categoryCard}>
              <Text style={styles.categoryText}>{item}</Text>
            </TouchableOpacity>
          )
        )}
      </View>

      {/* Restaurants populaires */}
      <Text style={styles.sectionTitle}>Restaurants populaires</Text>

      <View style={styles.restaurantCard}>
        <Text style={styles.restaurantName}>Green Garden</Text>
        <Text style={styles.restaurantDesc}>Healthy • ⭐ 4.8</Text>
      </View>

      <View style={styles.restaurantCard}>
        <Text style={styles.restaurantName}>Pizza House</Text>
        <Text style={styles.restaurantDesc}>Italien • ⭐ 4.5</Text>
      </View>

    </ScrollView>
  );
}

const PRIMARY = "#2ecc71"; // 🌿 Vert nature Click&Eat

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f9f38c",
    padding: 20,
  },
  header: {
    marginBottom: 25,
  },
  logo: {
    fontSize: 30,
    fontWeight: "bold",
  },
  green: {
    color: PRIMARY,
  },
  subtitle: {
    color: "#555",
    marginTop: 5,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 25,
    elevation: 3,
  },
  searchInput: {
    marginLeft: 10,
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 25,
  },
  categoryCard: {
    backgroundColor: PRIMARY,
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
  },
  categoryText: {
    color: "#fff",
    fontWeight: "bold",
  },
  restaurantCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  restaurantDesc: {
    color: "#777",
    marginTop: 5,
  },
});