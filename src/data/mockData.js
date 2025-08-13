export const mockData = {
  vendors: {
    'sangeetas-kitchen': {
      id: 'sangeetas-kitchen',
      name: "Sangeeta's Kitchen",
      subtitle: "SANGEETA TIFFIN SERVICE",
      contact: "8454823546 / 7718035732",
      description: "Authentic home-style cooking with fresh ingredients",
      rating: 4.8,
      menu: {
        // Thali Items
        'veg-thali': {
          id: 'veg-thali',
          name: 'Veg Thali',
          price: 80,
          category: 'thali',
          description: 'Complete vegetarian meal with dal, rice, sabzi, 4 chapati, salad, papad, achar',
          image: '🍛',
          isPopular: true,
          weeklyMenu: {
            monday: 'Dal Tadka, White Rice, Mix Veg, Chapati (4), Salad, Papad, Achar',
            tuesday: 'Choley, White Rice, Aloo Gobi, Chapati (4), Salad, Papad, Achar',
            wednesday: 'Mutter Paneer, White Rice, Baingan Bharta, Chapati (4), Salad, Papad, Achar',
            thursday: 'Dahi Kadi, White Rice, Kobi Flower, Chapati (4), Salad, Papad, Achar',
            friday: 'Punjabi Rajma, White Rice, Aloo Shimla Mirchi, Chapati (4), Salad, Papad, Achar',
            saturday: 'Pancharatna Dal, White Rice, Aloo Baingan, Chapati (4), Salad, Papad, Achar',
            sunday: 'Dal Fry, White Rice, Paneer Mashroom, Chapati (4), Salad, Papad, Achar'
          }
        },
        'chicken-thali': {
          id: 'chicken-thali',
          name: 'Chicken Thali',
          price: 120,
          category: 'thali',
          description: 'Chicken curry, white rice, dessert, 4 chapati, salad, papad',
          image: '🍗',
          isPopular: true
        },
        'mutton-thali': {
          id: 'mutton-thali',
          name: 'Mutton Thali',
          price: 150,
          category: 'thali',
          description: 'Mutton curry, white rice, dessert, 4 chapati, salad, papad',
          image: '🥘',
          isSpecial: true
        },
        'fish-thali': {
          id: 'fish-thali',
          name: 'Fish Thali',
          price: 110,
          category: 'thali',
          description: 'Fish curry, white rice, dessert, 4 chapati, salad, papad',
          image: '🐟'
        },
        // Vegetarian Items
        'matar-paneer': {
          id: 'matar-paneer',
          name: 'Matar Paneer',
          price: 60,
          category: 'veg',
          description: 'Green peas and cottage cheese curry',
          image: '🧀'
        },
        'palak-paneer': {
          id: 'palak-paneer',
          name: 'Palak Paneer',
          price: 60,
          category: 'veg',
          description: 'Spinach and cottage cheese curry',
          image: '🥬'
        },
        'shahi-paneer': {
          id: 'shahi-paneer',
          name: 'Shahi Paneer',
          price: 100,
          category: 'veg',
          description: 'Royal paneer curry in rich gravy',
          image: '👑'
        },
        'paneer-tikka-masala': {
          id: 'paneer-tikka-masala',
          name: 'Paneer Tikka Masala',
          price: 100,
          category: 'veg',
          description: 'Grilled paneer in spiced tomato gravy',
          image: '🔥'
        },
        'dal-tadka': {
          id: 'dal-tadka',
          name: 'Dal Tadka',
          price: 30,
          category: 'veg',
          description: 'Yellow lentils with aromatic tempering',
          image: '🥄'
        },
        'pancharatna-dal': {
          id: 'pancharatna-dal',
          name: 'Pancharatna Dal',
          price: 30,
          category: 'veg',
          description: 'Five lentil mixed dal',
          image: '🌟'
        },
        // Rice Items
        'jeera-rice': {
          id: 'jeera-rice',
          name: 'Jeera Rice',
          price: 30,
          category: 'rice',
          description: 'Cumin flavored basmati rice',
          image: '🍚'
        },
        'plain-rice': {
          id: 'plain-rice',
          name: 'Plain Rice',
          price: 20,
          category: 'rice',
          description: 'Steamed basmati rice',
          image: '🍛'
        },
        'fodini-rice': {
          id: 'fodini-rice',
          name: 'Fodini Rice',
          price: 35,
          category: 'rice',
          description: 'Spiced tempering rice',
          image: '🌶️'
        },
        // Roti & Paratha
        'jawar-roti': {
          id: 'jawar-roti',
          name: 'Jawar Roti',
          price: 15,
          category: 'bread',
          description: 'Sorghum flour flatbread',
          image: '🫓'
        },
        'kobi-paratha': {
          id: 'kobi-paratha',
          name: 'Kobi Paratha',
          price: 15,
          category: 'bread',
          description: 'Cabbage stuffed paratha',
          image: '🥬'
        },
        // Non-Veg Items
        'anda-curry': {
          id: 'anda-curry',
          name: 'Anda Curry (2 pieces)',
          price: 50,
          category: 'non-veg',
          description: 'Egg curry with spices',
          image: '🥚'
        },
        'chicken-sukha': {
          id: 'chicken-sukha',
          name: 'Chicken Sukha (5 pieces)',
          price: 80,
          category: 'non-veg',
          description: 'Dry chicken preparation',
          image: '🍗'
        },
        'chicken-masala': {
          id: 'chicken-masala',
          name: 'Chicken Masala (5 pieces)',
          price: 80,
          category: 'non-veg',
          description: 'Chicken in spiced gravy',
          image: '🔥'
        },
        'mutton-masala': {
          id: 'mutton-masala',
          name: 'Mutton Masala (5 pieces)',
          price: 120,
          category: 'non-veg',
          description: 'Mutton in rich spiced gravy',
          image: '🥘'
        }
      },
      discounts: [
        { type: 'student', description: '10% off for MBA students', code: 'MBA10' },
        { type: 'bulk', description: '15% off on orders above ₹200', code: 'BULK15' }
      ]
    },
    'sai-tiffin': {
      id: 'sai-tiffin',
      name: "Sai Tiffin",
      contact: "9876543210",
      description: "Traditional home-cooked meals",
      rating: 4.6,
      menu: {
        'veg-thali': {
          id: 'veg-thali',
          name: 'Veg Thali',
          price: 75,
          category: 'thali',
          description: 'Complete vegetarian meal with seasonal vegetables',
          image: '🍛',
          isPopular: true
        },
        'special-thali': {
          id: 'special-thali',
          name: 'Special Thali',
          price: 90,
          category: 'thali',
          description: 'Premium veg thali with sweets and extra items',
          image: '⭐',
          isSpecial: true
        },
        'dal-rice': {
          id: 'dal-rice',
          name: 'Dal Rice',
          price: 45,
          category: 'combo',
          description: 'Simple dal rice combo with pickle',
          image: '🍚'
        },
        'chole-rice': {
          id: 'chole-rice',
          name: 'Chole Rice',
          price: 50,
          category: 'combo',
          description: 'Spicy chickpeas with rice',
          image: '🌶️'
        },
        'rajma-rice': {
          id: 'rajma-rice',
          name: 'Rajma Rice',
          price: 55,
          category: 'combo',
          description: 'Kidney beans curry with rice',
          image: '🫘'
        },
        'sambar-rice': {
          id: 'sambar-rice',
          name: 'Sambar Rice',
          price: 50,
          category: 'combo',
          description: 'South Indian lentil curry with rice',
          image: '🥥'
        }
      },
      discounts: [
        { type: 'regular', description: '₹5 off on daily orders', code: 'DAILY5' }
      ]
    },
    'vishal-tiffin': {
      id: 'vishal-tiffin',
      name: "Vishal Shingare Tiffin",
      contact: "9123456789",
      description: "Authentic Maharashtrian homestyle cooking",
      rating: 4.7,
      menu: {
        'home-style-thali': {
          id: 'home-style-thali',
          name: 'Home Style Thali',
          price: 85,
          category: 'thali',
          description: 'Traditional Maharashtrian home-cooked meal',
          image: '🏠',
          isPopular: true
        },
        'rajma-rice': {
          id: 'rajma-rice',
          name: 'Rajma Rice',
          price: 55,
          category: 'combo',
          description: 'Kidney beans curry with steamed rice',
          image: '🫘'
        },
        'bhindi-roti': {
          id: 'bhindi-roti',
          name: 'Bhindi Roti',
          price: 60,
          category: 'combo',
          description: 'Okra curry with fresh rotis',
          image: '🌿'
        },
        'misal-pav': {
          id: 'misal-pav',
          name: 'Misal Pav',
          price: 40,
          category: 'snacks',
          description: 'Spicy sprouts curry with bread',
          image: '🌶️'
        },
        'poha': {
          id: 'poha',
          name: 'Poha',
          price: 25,
          category: 'breakfast',
          description: 'Flattened rice with vegetables',
          image: '🥄'
        }
      },
      discounts: [
        { type: 'weekend', description: '12% off on weekends', code: 'WEEKEND12' }
      ]
    },
    'guju-aunty': {
      id: 'guju-aunty',
      name: "Guju Aunty (Mess Mumbai)",
      contact: "9988776655",
      description: "Authentic Gujarati vegetarian cuisine",
      rating: 4.9,
      menu: {
        'gujarati-thali': {
          id: 'gujarati-thali',
          name: 'Gujarati Thali',
          price: 95,
          category: 'thali',
          description: 'Complete Gujarati meal with dal, sabzi, rotli, rice, sweets',
          image: '🍛',
          isPopular: true,
          isSpecial: true
        },
        'dhokla-combo': {
          id: 'dhokla-combo',
          name: 'Dhokla Combo',
          price: 40,
          category: 'snacks',
          description: 'Steamed dhokla with green chutney and sweets',
          image: '🟡'
        },
        'khichdi-kadhi': {
          id: 'khichdi-kadhi',
          name: 'Khichdi Kadhi',
          price: 65,
          category: 'combo',
          description: 'Comfort food combo with papad and pickle',
          image: '🥄'
        },
        'undhiyu-puri': {
          id: 'undhiyu-puri',
          name: 'Undhiyu Puri',
          price: 80,
          category: 'special',
          description: 'Seasonal mixed vegetable curry with puris',
          image: '🥒'
        },
        'thepla-combo': {
          id: 'thepla-combo',
          name: 'Thepla Combo',
          price: 45,
          category: 'breakfast',
          description: 'Spiced flatbread with yogurt and pickle',
          image: '🫓'
        },
        'handvo': {
          id: 'handvo',
          name: 'Handvo',
          price: 35,
          category: 'snacks',
          description: 'Savory lentil cake with chutney',
          image: '🍰'
        }
      },
      discounts: [
        { type: 'gujarati-special', description: '20% off on Gujarati Festival days', code: 'GUJFEST20' },
        { type: 'family', description: '10% off on orders above ₹150', code: 'FAMILY10' }
      ]
    }
  },

  mbaPrograms: {
    core: 'Core MBA',
    pharma: 'Pharma MBA (PM)',
    biotech: 'Biotech MBA (BM)'
  },

  paymentMethods: {
    monthly: 'Monthly Payment',
    spot: 'On-spot Payment'
  },

  orderStatuses: {
    preparing: 'Preparing',
    ready: 'Ready for Pickup',
    completed: 'Completed'
  },

  pickupLocation: "Ground Floor Desk, SIES Campus",

  // Sample analytics data for admin
  analytics: {
    totalOrders: 2847,
    totalRevenue: 124350,
    activeVendors: 4,
    avgOrderValue: 87,
    topVendors: [
      { name: "Sangeeta's Kitchen", revenue: 45670, percentage: 36.8 },
      { name: "Sai Tiffin", revenue: 38920, percentage: 31.3 },
      { name: "Guju Aunty", revenue: 24560, percentage: 19.8 },
      { name: "Vishal Shingare Tiffin", revenue: 15200, percentage: 12.1 }
    ],
    ordersByProgram: [
      { program: 'Core MBA', orders: 1564, percentage: 54.9 },
      { program: 'Pharma MBA (PM)', orders: 847, percentage: 29.8 },
      { program: 'Biotech MBA (BM)', orders: 436, percentage: 15.3 }
    ],
    popularItems: [
      { name: 'Veg Thali', orders: 892 },
      { name: 'Dal Rice', orders: 756 },
      { name: 'Chicken Thali', orders: 634 },
      { name: 'Paneer Masala', orders: 523 },
      { name: 'Mutton Curry', orders: 445 },
      { name: 'Gujarati Thali', orders: 398 }
    ],
    peakHours: {
      time: '12:30 PM - 1:30 PM',
      busiestDay: 'Wednesday',
      paymentSplit: { monthly: 68, spot: 32 }
    }
  }
};

export default mockData;