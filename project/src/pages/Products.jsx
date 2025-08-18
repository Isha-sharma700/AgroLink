// import React, { useState, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import { Search, Filter, Star } from 'lucide-react';
// import axios from 'axios';

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [sortBy, setSortBy] = useState('name');
//   const [isLoading, setIsLoading] = useState(true);

//   const categories = ['all', 'vegetables', 'fruits', 'herbs', 'grains', 'dairy'];

//   useEffect(() => {
//     // Simulate loading products
//     const mockProducts = [
//       {
//         id: '1',
//         name: 'Organic Tomatoes',
//         price: 4.99,
//         image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'vegetables',
//         farmerId: 'farmer1',
//         farmerName: 'Green Valley Farm',
//         rating: 4.8,
//         reviews: 124,
//         description: 'Fresh, juicy organic tomatoes grown with care.',
//         organic: true
//       },
//       {
//         id: '2',
//         name: 'Fresh Strawberries',
//         price: 6.99,
//         image: 'https://images.pexels.com/photos/46174/strawberries-berries-fruit-freshness-46174.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'fruits',
//         farmerId: 'farmer2',
//         farmerName: 'Berry Fields Farm',
//         rating: 4.9,
//         reviews: 89,
//         description: 'Sweet, red strawberries picked at peak ripeness.',
//         organic: true
//       },
//       {
//         id: '3',
//         name: 'Farm Fresh Lettuce',
//         price: 2.99,
//         image: 'https://images.pexels.com/photos/1352199/pexels-photo-1352199.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'vegetables',
//         farmerId: 'farmer1',
//         farmerName: 'Green Valley Farm',
//         rating: 4.6,
//         reviews: 67,
//         description: 'Crisp, fresh lettuce perfect for salads.',
//         organic: false
//       },
//       {
//         id: '4',
//         name: 'Organic Carrots',
//         price: 3.49,
//         image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'vegetables',
//         farmerId: 'farmer3',
//         farmerName: 'Sunshine Organic Farm',
//         rating: 4.7,
//         reviews: 95,
//         description: 'Sweet, crunchy organic carrots full of flavor.',
//         organic: true
//       },
//       {
//         id: '5',
//         name: 'Fresh Basil',
//         price: 2.49,
//         image: 'https://images.pexels.com/photos/4198021/pexels-photo-4198021.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'herbs',
//         farmerId: 'farmer2',
//         farmerName: 'Berry Fields Farm',
//         rating: 4.5,
//         reviews: 43,
//         description: 'Aromatic fresh basil perfect for cooking.',
//         organic: true
//       },
//       {
//         id: '6',
//         name: 'Farm Fresh Eggs',
//         price: 5.99,
//         image: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=500',
//         category: 'dairy',
//         farmerId: 'farmer3',
//         farmerName: 'Sunshine Organic Farm',
//         rating: 4.8,
//         reviews: 156,
//         description: 'Fresh eggs from free-range chickens.',
//         organic: true
//       }
//     ];

//     setTimeout(() => {
//       setProducts(mockProducts);
//       setFilteredProducts(mockProducts);
//       setIsLoading(false);
//     }, 1000);
//   }, []);

//   useEffect(() => {
//     let filtered = products.filter(product => {
//       const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                            product.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
//       const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
//       return matchesSearch && matchesCategory;
//     });

//     // Sort products
//     filtered.sort((a, b) => {
//       switch (sortBy) {
//         case 'price-low':
//           return a.price - b.price;
//         case 'price-high':
//           return b.price - a.price;
//         case 'rating':
//           return b.rating - a.rating;
//         default:
//           return a.name.localeCompare(b.name);
//       }
//     });

//     setFilteredProducts(filtered);
//   }, [products, searchTerm, selectedCategory, sortBy]);

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-3xl font-bold text-gray-900 mb-4">Fresh Products</h1>
//           <p className="text-gray-600">Discover fresh, high-quality produce from local farmers</p>
//         </div>

//         {/* Filters */}
//         <div className="bg-white p-6 rounded-lg shadow-md mb-8">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {/* Search */}
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//               <input
//                 type="text"
//                 placeholder="Search products..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
//               />
//             </div>

//             {/* Category Filter */}
//             <div className="relative">
//               <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
//               <select
//                 value={selectedCategory}
//                 onChange={(e) => setSelectedCategory(e.target.value)}
//                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none"
//               >
//                 {categories.map(category => (
//                   <option key={category} value={category}>
//                     {category.charAt(0).toUpperCase() + category.slice(1)}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Sort */}
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//               className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
//             >
//               <option value="name">Sort by Name</option>
//               <option value="price-low">Price: Low to High</option>
//               <option value="price-high">Price: High to Low</option>
//               <option value="rating">Highest Rated</option>
//             </select>
//           </div>
//         </div>

//         {/* Products Grid */}
//         {filteredProducts.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//             {filteredProducts.map(product => (
//               <Link
//                 key={product.id}
//                 to={`/products/₹{product.id}`}
//                 className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 overflow-hidden"
//               >
//                 <div className="relative">
//                   <img
//                     src={product.image}
//                     alt={product.name}
//                     className="w-full h-48 object-cover"
//                   />
//                   {product.organic && (
//                     <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
//                       Organic
//                     </span>
//                   )}
//                 </div>
//                 <div className="p-4">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
//                   <p className="text-sm text-gray-600 mb-2">{product.farmerName}</p>
//                   <div className="flex items-center mb-2">
//                     <Star className="h-4 w-4 text-yellow-400 fill-current" />
//                     <span className="ml-1 text-sm text-gray-600">
//                       {product.rating} ({product.reviews} reviews)
//                     </span>
//                   </div>
//                   <div className="flex justify-between items-center">
//                     <span className="text-xl font-bold text-green-600">₹{product.price}</span>
//                     <span className="text-sm text-gray-500">per lb</span>
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-12">
//             <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Products;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Star } from 'lucide-react';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [isLoading, setIsLoading] = useState(true);

  const categories = ['all', 'vegetables', 'fruits', 'herbs', 'grains', 'dairy'];

  useEffect(() => {
    // Simulate loading products
    const mockProducts = [
      {
        id: '1',
        name: 'Organic Tomatoes',
        price: 4.99,
        image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'vegetables',
        farmerId: 'farmer1',
        farmerName: 'Green Valley Farm',
        rating: 4.8,
        reviews: 124,
        description: 'Fresh, juicy organic tomatoes grown with care.',
        organic: true
      },
      {
        id: '2',
        name: 'Fresh Strawberries',
        price: 6.99,
        image: 'https://images.pexels.com/photos/46174/strawberries-berries-fruit-freshness-46174.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'fruits',
        farmerId: 'farmer2',
        farmerName: 'Berry Fields Farm',
        rating: 4.9,
        reviews: 89,
        description: 'Sweet, red strawberries picked at peak ripeness.',
        organic: true
      },
      {
        id: '3',
        name: 'Farm Fresh Lettuce',
        price: 2.99,
        image: 'https://images.pexels.com/photos/1352199/pexels-photo-1352199.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'vegetables',
        farmerId: 'farmer1',
        farmerName: 'Green Valley Farm',
        rating: 4.6,
        reviews: 67,
        description: 'Crisp, fresh lettuce perfect for salads.',
        organic: false
      },
      {
        id: '4',
        name: 'Organic Carrots',
        price: 3.49,
        image: 'https://images.pexels.com/photos/143133/pexels-photo-143133.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'vegetables',
        farmerId: 'farmer3',
        farmerName: 'Sunshine Organic Farm',
        rating: 4.7,
        reviews: 95,
        description: 'Sweet, crunchy organic carrots full of flavor.',
        organic: true
      },
      {
        id: '5',
        name: 'Fresh Basil',
        price: 2.49,
        image: 'https://images.pexels.com/photos/4198021/pexels-photo-4198021.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'herbs',
        farmerId: 'farmer2',
        farmerName: 'Berry Fields Farm',
        rating: 4.5,
        reviews: 43,
        description: 'Aromatic fresh basil perfect for cooking.',
        organic: true
      },
      {
        id: '6',
        name: 'Farm Fresh Eggs',
        price: 5.99,
        image: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=500',
        category: 'dairy',
        farmerId: 'farmer3',
        farmerName: 'Sunshine Organic Farm',
        rating: 4.8,
        reviews: 156,
        description: 'Fresh eggs from free-range chickens.',
        organic: true
      }
    ];

    setTimeout(() => {
      setProducts(mockProducts);
      setFilteredProducts(mockProducts);
      setIsLoading(false);
    }, 1000);
  }, []);

  useEffect(() => {
    let filtered = products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, sortBy]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Fresh Products</h1>
          <p className="text-gray-600">Discover fresh, high-quality produce from local farmers</p>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
            >
              <option value="name">Sort by Name</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <Link
                key={product.id}
                to={`/products/₹{product.id}`}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.organic && (
                    <span className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                      Organic
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{product.farmerName}</p>
                  <div className="flex items-center mb-2">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="ml-1 text-sm text-gray-600">
                      {product.rating} ({product.reviews} reviews)
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-green-600">₹{product.price}</span>
                    <span className="text-sm text-gray-500">per lb</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;