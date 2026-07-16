import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator } from 'react-native';
import { Card, Button, Text } from 'react-native-paper';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
}

export default function ProductDetail() {
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const filePath = 'https://dummyjson.com/products/2';

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Failed to load product details.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Product Detail</Text>
      <Card style={styles.card}>
        <Card.Cover source={{ uri: data.thumbnail }} style={styles.coverImage} />
        <Card.Content style={styles.cardContent}>
          <Text style={styles.productTitle}>Title: {data.title}</Text>
          <Text style={styles.infoText}>Description: {data.description}</Text>
          <Text style={styles.infoText}>Price: ${data.price}</Text>
          <Text style={styles.infoText}>Discount: {data.discountPercentage}%</Text>
          <Text style={styles.infoText}>Rating: {data.rating} stars</Text>
          <Text style={styles.infoText}>Stock: {data.stock} units</Text>
          <Text style={styles.infoText}>Brand: {data.brand}</Text>
          <Text style={styles.infoText}>Category: {data.category}</Text>
        </Card.Content>
        <Card.Actions style={styles.cardActions}>
          <Button mode="contained" onPress={() => { }} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            Delete
          </Button>
          <Button mode="contained" onPress={() => { }} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            Cancel
          </Button>
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    marginTop: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    overflow: 'hidden',
  },
  coverImage: {
    height: 220,
  },
  cardContent: {
    padding: 15,
  },
  productTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#111',
  },
  infoText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 5,
  },
  cardActions: {
    justifyContent: 'center',
    paddingBottom: 15,
    paddingTop: 5,
  },
  actionButton: {
    marginHorizontal: 10,
    paddingHorizontal: 10,
    backgroundColor: '#6200ee', // Matches the purple color in page 8 screenshot
    borderRadius: 20, // Rounded buttons
  },
  buttonLabel: {
    fontSize: 14,
    color: '#fff',
  },
});
