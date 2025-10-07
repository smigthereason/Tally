import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { useInventory } from '../context/InventoryContext';
import Icon from 'react-native-vector-icons/Ionicons';

const AddEditProductScreen = ({ route, navigation }: any) => {
  const { addProduct, updateProduct } = useInventory();
  const existingProduct = route.params?.product;

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: 'https://via.placeholder.com/150',
    quantity: '',
    price: '',
    cost: '',
    size: '',
    color: '',
    category: '',
    minStockLevel: '',
    supplier: '',
  });

  const categories = ['Clothes', 'Shoes', 'Foods & Beverage', 'Electronics', 'Home & Garden', 'Sports', 'Other'];

  useEffect(() => {
    if (existingProduct) {
      setFormData({
        name: existingProduct.name,
        description: existingProduct.description,
        image: existingProduct.image,
        quantity: existingProduct.quantity.toString(),
        price: existingProduct.price.toString(),
        cost: existingProduct.cost.toString(),
        size: existingProduct.size || '',
        color: existingProduct.color || '',
        category: existingProduct.category,
        minStockLevel: existingProduct.minStockLevel.toString(),
        supplier: existingProduct.supplier,
      });
    }
  }, [existingProduct]);

  const handleSave = () => {
    // Validation
    if (!formData.name || !formData.quantity || !formData.price || !formData.cost || !formData.category) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const productData = {
      name: formData.name,
      description: formData.description,
      image: formData.image,
      quantity: parseInt(formData.quantity),
      price: parseFloat(formData.price),
      cost: parseFloat(formData.cost),
      size: formData.size || undefined,
      color: formData.color || undefined,
      category: formData.category,
      minStockLevel: parseInt(formData.minStockLevel) || 5,
      supplier: formData.supplier,
      inStock: parseInt(formData.quantity) > 0,
    };

    if (existingProduct) {
      updateProduct(existingProduct.id, productData);
    } else {
      addProduct(productData);
    }

    navigation.goBack();
  };

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        {existingProduct ? 'Edit Product' : 'Add New Product'}
      </Text>

      {/* Product Image */}
      <View style={styles.imageSection}>
        <Image source={{ uri: formData.image }} style={styles.productImage} />
        <TouchableOpacity style={styles.changeImageButton}>
          <Text style={styles.changeImageText}>Change Image</Text>
        </TouchableOpacity>
      </View>

      {/* Basic Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Basic Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Product Name *</Text>
          <TextInput
            style={styles.input}
            value={formData.name}
            onChangeText={(value) => updateField('name', value)}
            placeholder="Enter product name"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={formData.description}
            onChangeText={(value) => updateField('description', value)}
            placeholder="Enter product description"
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Category *</Text>
          <View style={styles.categoryGrid}>
            {categories.map(category => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.categoryButton,
                  formData.category === category && styles.categoryButtonSelected
                ]}
                onPress={() => updateField('category', category)}
              >
                <Text style={[
                  styles.categoryText,
                  formData.category === category && styles.categoryTextSelected
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      {/* Pricing & Stock */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pricing & Stock</Text>
        
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Quantity *</Text>
            <TextInput
              style={styles.input}
              value={formData.quantity}
              onChangeText={(value) => updateField('quantity', value)}
              placeholder="0"
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Min Stock Level</Text>
            <TextInput
              style={styles.input}
              value={formData.minStockLevel}
              onChangeText={(value) => updateField('minStockLevel', value)}
              placeholder="5"
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Price ($) *</Text>
            <TextInput
              style={styles.input}
              value={formData.price}
              onChangeText={(value) => updateField('price', value)}
              placeholder="0.00"
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Cost ($) *</Text>
            <TextInput
              style={styles.input}
              value={formData.cost}
              onChangeText={(value) => updateField('cost', value)}
              placeholder="0.00"
              keyboardType="numeric"
            />
          </View>
        </View>
      </View>

      {/* Attributes */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Attributes</Text>
        
        <View style={styles.row}>
          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Size</Text>
            <TextInput
              style={styles.input}
              value={formData.size}
              onChangeText={(value) => updateField('size', value)}
              placeholder="e.g., M, 42, 500ml"
            />
          </View>

          <View style={[styles.inputGroup, styles.halfInput]}>
            <Text style={styles.label}>Color</Text>
            <TextInput
              style={styles.input}
              value={formData.color}
              onChangeText={(value) => updateField('color', value)}
              placeholder="e.g., Red, Black"
            />
          </View>
        </View>
      </View>

      {/* Supplier Information */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Supplier Information</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Supplier</Text>
          <TextInput
            style={styles.input}
            value={formData.supplier}
            onChangeText={(value) => updateField('supplier', value)}
            placeholder="Enter supplier name"
          />
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>
          {existingProduct ? 'Update Product' : 'Add Product'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  imageSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  productImage: {
    width: 150,
    height: 150,
    borderRadius: 12,
    marginBottom: 12,
  },
  changeImageButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  changeImageText: {
    color: 'white',
    fontWeight: '600',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 8,
    marginBottom: 8,
  },
  categoryButtonSelected: {
    backgroundColor: '#007AFF',
  },
  categoryText: {
    color: '#666',
    fontWeight: '600',
  },
  categoryTextSelected: {
    color: 'white',
  },
  saveButton: {
    backgroundColor: '#4CD964',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddEditProductScreen;
