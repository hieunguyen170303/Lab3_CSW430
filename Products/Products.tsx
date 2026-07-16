import React, { useState, useEffect } from 'react';
import { View, FlatList, Image, StyleSheet, ActivityIndicator } from 'react-native';
import { Button, Text, Card } from 'react-native-paper';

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

export default function ProductList() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const filePath = 'https://dummyjson.com/products/';

  useEffect(() => {
    fetch(filePath)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((d) => {
        setData(d.products);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching data:', error);
        setLoading(false);
      });
  }, []);

  const renderItem = ({ item }: { item: Product }) => (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.row}>
          <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Title: </Text>
              <Text style={styles.boldValue}>{item.title}</Text>
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Description: </Text>
              {item.description}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Price: </Text>
              {`${item.price}`}
            </Text>
            <Text style={[styles.infoText, styles.discountText]}>
              <Text style={styles.boldLabel}>Discount: </Text>
              {`${item.discountPercentage}`} off
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Rating: </Text>
              {`${item.rating}`}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Stock: </Text>
              {`${item.stock}`}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Brand: </Text>
              {item.brand}
            </Text>
            <Text style={styles.infoText}>
              <Text style={styles.boldLabel}>Category: </Text>
              {item.category}
            </Text>
          </View>
        </View>
        <View style={styles.buttonGroup}>
          <Button mode="contained" onPress={() => {}} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            DETAIL
          </Button>
          <Button mode="contained" onPress={() => {}} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            ADD
          </Button>
          <Button mode="contained" onPress={() => {}} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            DELETE
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Product list</Text>
      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#007bff" />
        </View>
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 15,
    marginHorizontal: 15,
    color: '#333',
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  card: {
    marginBottom: 15,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cardContent: {
    padding: 10,
  },
  row: {
    flexDirection: 'row',
  },
  thumbnail: {
    width: 90,
    height: 90,
    borderRadius: 4,
    marginRight: 12,
    alignSelf: 'flex-start',
  },
  infoContainer: {
    flex: 1,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    marginBottom: 2,
  },
  boldLabel: {
    fontWeight: 'bold',
    color: '#555',
  },
  boldValue: {
    fontWeight: 'bold',
    color: '#111',
  },
  discountText: {
    color: '#4caf50',
    fontWeight: 'bold',
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
    borderRadius: 4,
    backgroundColor: '#2196F3', // Matches the blue buttons in screenshot
  },
  buttonLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#fff',
  },
});
