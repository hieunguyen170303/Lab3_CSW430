import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import { TextInput, Button, Text } from 'react-native-paper';

export default function Product_Add() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discountPercentage, setDiscountPercentage] = useState('');
  const [rating, setRating] = useState('');
  const [stock, setStock] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [images, setImages] = useState('');

  const handleSubmit = () => {
    fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: title,
        description: description,
        price: price,
        discountPercentage: discountPercentage,
        rating: rating,
        stock: stock,
        brand: brand,
        category: category,
        images: images,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        Alert.alert("Add sucessfull");
      })
      .catch((err) => {
        console.error(err);
        Alert.alert("Error adding product");
      });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Add a Product</Text>

      <Text style={styles.label}>Title</Text>
      <TextInput
        placeholder="Enter title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        placeholder="Enter description"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
        multiline
      />

      <Text style={styles.label}>Price</Text>
      <TextInput
        placeholder="Enter price"
        value={price}
        onChangeText={setPrice}
        style={styles.input}
        keyboardType="numeric"
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Discount Percentage</Text>
      <TextInput
        placeholder="Enter discount percentage"
        value={discountPercentage}
        onChangeText={setDiscountPercentage}
        style={styles.input}
        keyboardType="numeric"
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Rating</Text>
      <TextInput
        placeholder="Enter rating"
        value={rating}
        onChangeText={setRating}
        style={styles.input}
        keyboardType="numeric"
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Stock</Text>
      <TextInput
        placeholder="Enter stock"
        value={stock}
        onChangeText={setStock}
        style={styles.input}
        keyboardType="numeric"
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Brand</Text>
      <TextInput
        placeholder="Enter brand"
        value={brand}
        onChangeText={setBrand}
        style={styles.input}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        placeholder="Enter category"
        value={category}
        onChangeText={setCategory}
        style={styles.input}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Text style={styles.label}>Images</Text>
      <TextInput
        placeholder="Enter images URL(s)"
        value={images}
        onChangeText={setImages}
        style={styles.input}
        mode="outlined"
        outlineColor="#ccc"
        activeOutlineColor="#2196F3"
      />

      <Button mode="contained" onPress={handleSubmit} style={styles.submitButton} labelStyle={styles.submitButtonLabel}>
        SUBMIT
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0000ff', // Blue title as shown in screenshot
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 10,
    marginBottom: 4,
  },
  input: {
    backgroundColor: '#fff',
    marginBottom: 8,
    height: 48,
  },
  submitButton: {
    marginTop: 20,
    backgroundColor: '#2196F3',
    borderRadius: 4,
    paddingVertical: 4,
  },
  submitButtonLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});
