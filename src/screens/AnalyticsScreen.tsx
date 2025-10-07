import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useInventory } from '../context/InventoryContext';
import { LineChart, BarChart, PieChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';

const AnalyticsScreen = () => {
  const { analytics, products, sales } = useInventory();
  const screenWidth = Dimensions.get('window').width;

  const chartConfig = {
    backgroundColor: '#ffffff',
    backgroundGradientFrom: '#ffffff',
    backgroundGradientTo: '#ffffff',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    style: {
      borderRadius: 16,
    },
    propsForDots: {
      r: '4',
      strokeWidth: '2',
      stroke: '#007AFF',
    },
  };

  const categoryData = products.reduce((acc: any, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1;
    return acc;
  }, {});

  const pieChartData = Object.keys(categoryData).map((category, index) => {
    const colors = ['#007AFF', '#4CD964', '#FF3B30', '#FF9500', '#5856D6'];
    return {
      name: category,
      population: categoryData[category],
      color: colors[index % colors.length],
      legendFontColor: '#7F7F7F',
      legendFontSize: 12,
    };
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Analytics & Reports</Text>

      {/* Key Metrics */}
      <View style={styles.metricsGrid}>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{analytics.totalProducts}</Text>
          <Text style={styles.metricLabel}>Total Products</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>{analytics.lowStockItems}</Text>
          <Text style={styles.metricLabel}>Low Stock</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>${analytics.totalSales}</Text>
          <Text style={styles.metricLabel}>Total Revenue</Text>
        </View>
        <View style={styles.metricCard}>
          <Text style={styles.metricValue}>${analytics.monthlyRevenue}</Text>
          <Text style={styles.metricLabel}>Monthly Revenue</Text>
        </View>
      </View>

      {/* Sales Trend Chart */}
      <View style={styles.chartSection}>
        <Text style={styles.chartTitle}>Sales Trend (Last 7 Days)</Text>
        <LineChart
          data={{
            labels: analytics.salesData.map(d => d.date.split('/')[1]),
            datasets: [
              {
                data: analytics.salesData.map(d => d.sales),
              },
            ],
          }}
          width={screenWidth - 32}
          height={220}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </View>

      {/* Category Distribution */}
      <View style={styles.chartSection}>
        <Text style={styles.chartTitle}>Product Categories</Text>
        <PieChart
          data={pieChartData}
          width={screenWidth - 32}
          height={200}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          style={styles.chart}
        />
      </View>

      {/* Top Selling Products */}
      <View style={styles.chartSection}>
        <Text style={styles.chartTitle}>Top Selling Products</Text>
        <View style={styles.topProductsList}>
          {analytics.topSellingProducts.map((product, index) => (
            <View key={product.id} style={styles.productItem}>
              <View style={styles.productRank}>
                <Text style={styles.rankText}>{index + 1}</Text>
              </View>
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productDetails}>
                  Stock: {product.quantity} | ${product.price}
                </Text>
              </View>
              <View style={[
                styles.stockLevel,
                { backgroundColor: product.quantity <= product.minStockLevel ? '#FF3B30' : '#4CD964' }
              ]}>
                <Text style={styles.stockLevelText}>
                  {product.quantity <= product.minStockLevel ? 'Low' : 'Good'}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Sales Performance - Simplified without BarChart for now */}
      <View style={styles.chartSection}>
        <Text style={styles.chartTitle}>Daily Sales Performance</Text>
        <View style={styles.simpleChart}>
          <Text style={styles.simpleChartText}>Chart visualization coming soon</Text>
          <Text style={styles.simpleChartSubtext}>
            Total Sales: ${analytics.totalSales}
          </Text>
        </View>
      </View>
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
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 4,
  },
  metricLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  chartSection: {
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
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  chart: {
    borderRadius: 8,
  },
  topProductsList: {
    marginTop: 8,
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  productRank: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#007AFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rankText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  productDetails: {
    fontSize: 12,
    color: '#666',
  },
  stockLevel: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  stockLevelText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  simpleChart: {
    height: 120,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  simpleChartText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  simpleChartSubtext: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
});

export default AnalyticsScreen;
