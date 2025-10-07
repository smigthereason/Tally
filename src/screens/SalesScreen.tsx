import React, { useState } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  TextInput 
} from 'react-native';
import { useInventory } from '../context/InventoryContext';
import Icon from 'react-native-vector-icons/Ionicons';
import { Sale, Product } from '../types';

const SalesScreen = () => {
  const { sales, products, addSale, addNotification } = useInventory();
  const [showSaleModal, setShowSaleModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [saleQuantity, setSaleQuantity] = useState('1');
  const [salePrice, setSalePrice] = useState('');
  const [customerName, setCustomerName] = useState('');

  const handleRecordSale = () => {
    if (!selectedProduct || !saleQuantity || !salePrice) return;

    const saleData = {
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      quantity: parseInt(saleQuantity),
      price: parseFloat(salePrice),
      total: parseInt(saleQuantity) * parseFloat(salePrice),
      date: new Date(),
      customer: customerName || 'Walk-in Customer',
    };

    addSale(saleData);
    
    // Add notification for low stock if applicable
    const newQuantity = selectedProduct.quantity - parseInt(saleQuantity);
    if (newQuantity <= selectedProduct.minStockLevel) {
      addNotification({
        title: 'Low Stock Alert',
        message: `${selectedProduct.name} is running low (${newQuantity} items left)`,
        type: 'warning',
      });
    }

    setShowSaleModal(false);
    setSelectedProduct(null);
    setSaleQuantity('1');
    setSalePrice('');
    setCustomerName('');
  };

  const renderSaleItem = ({ item }: { item: Sale }) => (
    <View style={styles.saleItem}>
      <View style={styles.saleHeader}>
        <Text style={styles.productName}>{item.productName}</Text>
        <Text style={styles.saleTotal}>${item.total}</Text>
      </View>
      <View style={styles.saleDetails}>
        <Text style={styles.saleDetail}>Qty: {item.quantity}</Text>
        <Text style={styles.saleDetail}>Price: ${item.price}</Text>
        <Text style={styles.saleDetail}>Customer: {item.customer}</Text>
      </View>
      <Text style={styles.saleDate}>
        {item.date.toLocaleDateString()} at {item.date.toLocaleTimeString()}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Sales Records</Text>
        <TouchableOpacity 
          style={styles.addSaleButton}
          onPress={() => setShowSaleModal(true)}
        >
          <Icon name="add" size={20} color="white" />
          <Text style={styles.addSaleButtonText}>New Sale</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.salesSummary}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>${sales.reduce((sum, sale) => sum + sale.total, 0)}</Text>
          <Text style={styles.summaryLabel}>Total Revenue</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>{sales.length}</Text>
          <Text style={styles.summaryLabel}>Total Sales</Text>
        </View>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>
            {sales.reduce((sum, sale) => sum + sale.quantity, 0)}
          </Text>
          <Text style={styles.summaryLabel}>Items Sold</Text>
        </View>
      </View>

      <FlatList
        data={sales.sort((a, b) => b.date.getTime() - a.date.getTime())}
        renderItem={renderSaleItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Icon name="receipt-outline" size={64} color="#ccc" />
            <Text style={styles.emptyStateText}>No sales recorded yet</Text>
          </View>
        }
      />

      {/* Sale Modal */}
      <Modal visible={showSaleModal} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Record New Sale</Text>
              <TouchableOpacity onPress={() => setShowSaleModal(false)}>
                <Icon name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Select Product</Text>
            <View style={styles.productSelector}>
              {products.filter(p => p.inStock).map(product => (
                <TouchableOpacity
                  key={product.id}
                  style={[
                    styles.productOption,
                    selectedProduct?.id === product.id && styles.productOptionSelected
                  ]}
                  onPress={() => {
                    setSelectedProduct(product);
                    setSalePrice(product.price.toString());
                  }}
                >
                  <Text style={styles.productOptionText}>{product.name}</Text>
                  <Text style={styles.productStock}>Stock: {product.quantity}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Quantity</Text>
            <TextInput
              style={styles.input}
              value={saleQuantity}
              onChangeText={setSaleQuantity}
              keyboardType="numeric"
              placeholder="Enter quantity"
            />

            <Text style={styles.label}>Sale Price ($)</Text>
            <TextInput
              style={styles.input}
              value={salePrice}
              onChangeText={setSalePrice}
              keyboardType="numeric"
              placeholder="Enter sale price"
            />

            <Text style={styles.label}>Customer Name (Optional)</Text>
            <TextInput
              style={styles.input}
              value={customerName}
              onChangeText={setCustomerName}
              placeholder="Enter customer name"
            />

            {selectedProduct && (
              <View style={styles.saleSummary}>
                <Text style={styles.saleSummaryText}>
                  Total: ${parseInt(saleQuantity || '0') * parseFloat(salePrice || '0')}
                </Text>
              </View>
            )}

            <TouchableOpacity 
              style={[
                styles.recordButton,
                (!selectedProduct || !saleQuantity || !salePrice) && styles.recordButtonDisabled
              ]}
              onPress={handleRecordSale}
              disabled={!selectedProduct || !saleQuantity || !salePrice}
            >
              <Text style={styles.recordButtonText}>Record Sale</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  addSaleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CD964',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addSaleButtonText: {
    color: 'white',
    fontWeight: 'bold',
    marginLeft: 8,
  },
  salesSummary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#666',
  },
  saleItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  saleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  saleTotal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CD964',
  },
  saleDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  saleDetail: {
    fontSize: 14,
    color: '#666',
  },
  saleDate: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#666',
    marginTop: 12,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  productSelector: {
    maxHeight: 150,
  },
  productOption: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    marginBottom: 8,
  },
  productOptionSelected: {
    borderColor: '#007AFF',
    backgroundColor: '#f0f8ff',
  },
  productOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  productStock: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  saleSummary: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginVertical: 16,
  },
  saleSummaryText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  recordButton: {
    backgroundColor: '#4CD964',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  recordButtonDisabled: {
    backgroundColor: '#ccc',
  },
  recordButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default SalesScreen;
