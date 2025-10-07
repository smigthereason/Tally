# Tally - Inventory Management App 📊

Tally is a comprehensive React Native inventory management application built with TypeScript, designed to help businesses efficiently track stock, monitor sales, and analyze business performance.

## 🚀 Features

### 📦 Inventory Management

- **Product Catalog**: Complete product management with images, descriptions, and attributes
- **Stock Tracking**: Real-time stock level monitoring with in/out of stock indicators
- **Product Categories**: Organized by types (Clothes, Shoes, Foods & Beverage, Electronics, etc.)
- **Attributes Support**: Size, color, and custom product attributes
- **Supplier Management**: Track product suppliers and contact information

### 💰 Sales & Revenue

- **Sales Recording**: Easy sales transaction recording with customer details
- **Revenue Tracking**: Monitor total sales and revenue in real-time
- **Customer Management**: Track customer purchases and preferences
- **Transaction History**: Complete sales history with timestamps

### 📈 Analytics & Reporting

- **Dashboard Overview**: Key metrics and performance indicators
- **Sales Analytics**: Visual charts and graphs for sales trends
- **Stock Analytics**: Inventory performance and turnover rates
- **Category Analysis**: Product category distribution and performance
- **Top Products**: Identify best-selling and slow-moving items

### 🔔 Smart Notifications

- **Low Stock Alerts**: Automatic notifications for products running low
- **Sales Notifications**: Real-time updates on sales activities
- **System Alerts**: Important business intelligence notifications

### 👥 Multi-User Support

- **Admin Dashboard**: Comprehensive overview of all business operations
- **Client Access**: Individual business portals for each client
- **Role-based Access**: Different permissions for admins and clients

## 🛠 Technology Stack

### Frontend

- **React Native** with TypeScript
- **Expo** for cross-platform development
- **React Navigation** for seamless navigation
- **React Native Vector Icons** for beautiful UI icons

### State Management & Data

- **React Context API** for global state management
- **Async Storage** for local data persistence
- **Moment.js** for date/time handling

### UI & Charts

- **React Native Chart Kit** for data visualization
- **Victory Native** for advanced charting capabilities
- **Custom Design System** with consistent color scheme

### Navigation

- **Bottom Tab Navigation** for main app sections
- **Stack Navigation** for detailed views and forms
- **Modal Screens** for quick actions

## 🎨 Color Scheme

The app uses a professional color palette:

- **Primary Blue**: `#007AFF` - Main actions and highlights
- **Success Green**: `#4CD964` - Positive actions and in-stock indicators
- **Error Red**: `#FF3B30` - Delete actions and out-of-stock indicators
- **Warning Orange**: `#FF9500` - Medium priority alerts
- **Neutral Grays**: Various shades for text and backgrounds

## 📱 App Structure

```
Tally/
├── App.tsx                          # Main app entry point
├── src/
│   ├── components/                  # Reusable UI components
│   ├── screens/                     # Main app screens
│   │   ├── DashboardScreen.tsx
│   │   ├── InventoryScreen.tsx
│   │   ├── SalesScreen.tsx
│   │   ├── AnalyticsScreen.tsx
│   │   ├── NotificationsScreen.tsx
│   │   ├── ProductDetailScreen.tsx
│   │   └── AddEditProductScreen.tsx
│   ├── context/                     # React Context for state management
│   │   └── InventoryContext.tsx
│   ├── types/                       # TypeScript type definitions
│   │   └── index.ts
│   └── navigation/                  # Navigation configuration
├── assets/                          # Images, icons, and static files
└── app.json                         # Expo configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- Expo Go app on your mobile device

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/smigthereason/Tally.git
   cd Tally
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install additional required packages**

   ```bash
   npm install react-native-vector-icons react-native-chart-kit victory-native @react-native-async-storage/async-storage moment react-native-svg
   ```

4. **Start the development server**

   ```bash
   npx expo start
   ```

5. **Run on your device**
   - Scan the QR code with Expo Go app (Android)
   - Use the Expo Go app (iOS) to scan the QR code

### Development Commands

```bash
# Start development server
npm start

# Start with clean cache
npx expo start -c

# Build for production
expo build:android
expo build:ios

# Run on specific platform
npm run android
npm run ios
npm run web
```

## 📊 Core Features Detailed

### Inventory Management

- Add products with images, descriptions, and custom attributes
- Track stock levels with minimum stock alerts
- Categorize products for better organization
- Search and filter products by various criteria

### Sales Tracking

- Record sales with customer information
- Automatic stock deduction on sales
- Sales history with detailed transaction data
- Revenue calculation and reporting

### Analytics Dashboard

- Real-time business metrics
- Sales trend analysis
- Product performance tracking
- Inventory health monitoring

### Notifications System

- Proactive low stock warnings
- Sales activity notifications
- System status alerts
- Read/unread notification management

## 🔧 Customization

### Adding New Product Categories

Edit the categories array in `AddEditProductScreen.tsx`:

```typescript
const categories = [
  'Clothes', 
  'Shoes', 
  'Foods & Beverage', 
  'Electronics', 
  'Home & Garden', 
  'Sports', 
  'Other'
];
```

### Modifying Color Scheme

Update the color constants in respective screen files or create a central theme file.

### Adding New Analytics

Extend the Analytics interface in `src/types/index.ts` and update the analytics calculations in `InventoryContext.tsx`.

## 📈 Future Enhancements

- Barcode Scanner Integration
- Multi-language Support
- Cloud Sync & Backup
- Advanced Reporting
- Supplier Portal
- Purchase Order Management
- Inventory Forecasting
- Multi-currency Support
- Tax Calculation
- API Integration

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

**JSON Parse Errors**

- Ensure `package.json` and `app.json` don't have BOM characters
- Use Node.js to recreate files if needed

**Navigation Issues**

- Clear Expo cache with `npx expo start -c`
- Check all screen imports in `App.tsx`

**Missing Dependencies**

- Run `npm install` to ensure all packages are installed
- Check `package.json` for required dependencies

### Getting Help

- Check the [Expo documentation](https://docs.expo.dev/)
- Review [React Navigation guides](https://reactnavigation.org/docs/getting-started)
- Create an issue in the repository

## 🙏 Acknowledgments

- Expo team for the excellent development platform
- React Native community for continuous improvements
- Contributors and testers who help improve the app

---

Built with ❤️ using React Native, TypeScript, and Expo
