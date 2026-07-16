import React, { useState } from 'react';
import { View, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { TextInput, Button, Card, Text } from 'react-native-paper';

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

export default function ProductSearch() {
  const [data, setData] = useState<Product[]>([]);
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  let filePath = 'https://dummyjson.com/products';

  const searchProduct = () => {
    if (value !== '') {
      setLoading(true);
      filePath = 'https://dummyjson.com/products/search?q=' + value;
      fetch(filePath)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.json();
        })
        .then((d) => {
          setData(d.products || []);
          setLoading(false);
        })
        .catch((error) => {
          console.error('Error fetching data:', error);
          setLoading(false);
        });
    }
  };

  const renderItem = ({ item }: { item: Product }) => (
    <View style={styles.itemContainer}>
      <Text style={styles.cardHeaderTitle}>Product Detail</Text>
      <Card style={styles.card}>
        <Card.Cover source={{ uri: item.thumbnail }} style={styles.coverImage} />
        <Card.Content style={styles.cardContent}>
          <Text style={styles.productTitle}>Title: {item.title}</Text>
          <Text style={styles.infoText}>Description: {item.description}</Text>
          <Text style={styles.infoText}>Price: ${item.price}</Text>
          <Text style={styles.infoText}>Discount: {item.discountPercentage}%</Text>
          <Text style={styles.infoText}>Rating: {item.rating} stars</Text>
          <Text style={styles.infoText}>Stock: {item.stock} units</Text>
          <Text style={styles.infoText}>Brand: {item.brand}</Text>
          <Text style={styles.infoText}>Category: {item.category}</Text>
        </Card.Content>
      </Card>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Search Products</Text>
      
      <TextInput
        placeholder="Search query..."
        value={value}
        onChangeText={setValue}
        style={styles.searchInput}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Button mode="contained" onPress={searchProduct} style={styles.searchButton} labelStyle={styles.searchButtonLabel}>
        SEARCH
      </Button>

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
          ListEmptyComponent={
            value !== '' && !loading ? (
              <Text style={styles.emptyText}>No products found.</Text>
            ) : null
          }
        />
      )}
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
    marginBottom: 10,
  },
  searchInput: {
    backgroundColor: '#fff',
    marginBottom: 10,
    height: 48,
  },
  searchButton: {
    backgroundColor: '#2196F3',
    borderRadius: 4,
    marginBottom: 15,
  },
  searchButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  loaderContainer: {
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingBottom: 20,
  },
  itemContainer: {
    marginBottom: 20,
  },
  cardHeaderTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 6,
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
    height: 180,
  },
  cardContent: {
    padding: 15,
  },
  productTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#111',
  },
  infoText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 4,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    fontSize: 16,
    color: '#888',
  },
});
