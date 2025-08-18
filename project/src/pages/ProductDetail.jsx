// import React, { useState, useEffect } from 'react';
// import { useParams, Link, useNavigate } from 'react-router-dom'; // Change useHistory to useNavigate
// import { useCart } from '../contexts/CartContext';
// import { Star, Plus, Minus, ShoppingCart, Heart, Truck, Shield, ArrowLeft } from 'lucide-react';
// const ProductDetail = () => {
//   const { id } = useParams();
//   const { addToCart } = useCart();
//   const navigate = useNavigate(); // Use useNavigate instead of useHistory
//   const [product, setProduct] = useState(null);
//   const [quantity, setQuantity] = useState(1);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isFavorite, setIsFavorite] = useState(false);
  
//   // Step 1: Add a state variable to simulate user authentication
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // Change this based on your login logic

//   useEffect(() => {
//     // Mock product data - in a real app, this would fetch from an API
//     const mockProduct = {
//       id: id || '1',
//       name: 'Organic Tomatoes',
//       price: 4.99,
//       image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800',
//       category: 'vegetables',
//       farmerId: 'farmer1',
//       farmerName: 'Green Valley Farm',
//       rating: 4.8,
//       reviews: 124,
//       description: 'Premium organic tomatoes grown with sustainable farming practices. These vine-ripened tomatoes are bursting with flavor and packed with nutrients. Perfect for salads, cooking, or eating fresh.',
//       organic: true,
//       inStock: true,
//       nutritionFacts: {
//         calories: 18,
//         protein: '0.9g',
//         carbs: '3.9g',
//         fiber: '1.2g',
//         vitamins: ['Vitamin C', 'Vitamin K', 'Folate', 'Potassium']
//       },
//       benefits: [
//         'Rich in antioxidants like lycopene',
//         'Good source of vitamin C and potassium',
//         'Low in calories and fat',
//         'May help reduce risk of heart disease',
//         'Supports healthy skin and immune system'
//       ]
//     };

//     setTimeout(() => {
//       setProduct(mockProduct);
//       setIsLoading(false);
//     }, 1000);
//   }, [id]);

//   // const handleAddToCart = () => {
//   //   if (product) {
//   //     for (let i = 0; i < quantity; i++) {
//   //       addToCart({
//   //         id: product.id,
//   //         name: product.name,
//   //         price: product.price,
//   //         image: product.image,
//   //         farmerId: product.farmerId,
//   //         farmerName: product.farmerName
//   //       });
//   //     }
//   //     alert(`Added ₹{quantity} ₹{product.name} to cart!`);
//   //   }
//   // };
//   const handleAddToCart = () => {
//     // Step 2: Check if the user is logged in
//     if (!isLoggedIn) {
//       alert('Please log in first!');
// navigate('/login');
//       return;
//     }
//     if (product) {
//       for (let i = 0; i < quantity; i++) {
//         addToCart({
//           id: product.id,
//           name: product.name,
//           price: product.price,
//           image: product.image,
//           farmerId: product.farmerId,
//           farmerName: product.farmerName
//         });
//       }
//       alert(`Added ${quantity} ${product.name} to cart!`);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
//           <Link to="/products" className="text-green-600 hover:text-green-500">
//             Back to products
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Breadcrumb */}
//         <div className="mb-8">
//           <Link
//             to="/products"
//             className="inline-flex items-center text-green-600 hover:text-green-500 font-medium"
//           >
//             <ArrowLeft className="h-4 w-4 mr-2" />
//             Back to Products
//           </Link>
//         </div>

//         <div className="bg-white rounded-lg shadow-lg overflow-hidden">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
//             {/* Product Image */}
//             <div className="relative">
//               <img
//                 src={product.image}
//                 alt={product.name}
//                 className="w-full h-96 object-cover rounded-lg"
//               />
//               {product.organic && (
//                 <span className="absolute top-4 right-4 bg-green-600 text-white text-sm px-3 py-1 rounded-full">
//                   Organic
//                 </span>
//               )}
//               <button
//                 onClick={() => setIsFavorite(!isFavorite)}
//                 className={`absolute top-4 left-4 p-2 rounded-full ₹{
//                   isFavorite ? 'bg-red-100 text-red-600' : 'bg-white text-gray-400'
//                 } hover:bg-red-100 hover:text-red-600 transition-colors`}
//               >
//                 <Heart className={`h-5 w-5 ₹{isFavorite ? 'fill-current' : ''}`} />
//               </button>
//             </div>

//             {/* Product Info */}
//             <div>
//               <div className="mb-4">
//                 <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
//                 <p className="text-lg text-gray-600 mb-2">from {product.farmerName}</p>
//                 <div className="flex items-center mb-4">
//                   <div className="flex items-center">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`h-5 w-5 ₹{
//                           i < Math.floor(product.rating)
//                             ? 'text-yellow-400 fill-current'
//                             : 'text-gray-300'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                   <span className="ml-2 text-gray-600">
//                     {product.rating} ({product.reviews} reviews)
//                   </span>
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <span className="text-3xl font-bold text-green-600">₹{product.price}</span>
//                 <span className="text-gray-500 ml-2">per lb</span>
//               </div>

//               <p className="text-gray-700 mb-6 leading-relaxed">
//                 {product.description}
//               </p>

//               {/* Quantity and Add to Cart */}
//               <div className="mb-6">
//                 <div className="flex items-center space-x-4 mb-4">
//                   <label className="text-sm font-medium text-gray-700">Quantity:</label>
//                   <div className="flex items-center border border-gray-300 rounded-md">
//                     <button
//                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                       className="p-2 hover:bg-gray-100 transition-colors"
//                     >
//                       <Minus className="h-4 w-4" />
//                     </button>
//                     <span className="px-4 py-2 border-x">{quantity}</span>
//                     <button
//                       onClick={() => setQuantity(quantity + 1)}
//                       className="p-2 hover:bg-gray-100 transition-colors"
//                     >
//                       <Plus className="h-4 w-4" />
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   onClick={handleAddToCart}
//                   disabled={!product.inStock}
//                   className="w-full bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
//                 >
//                   <ShoppingCart className="h-5 w-5 mr-2" />
//                   {product.inStock ? 'Add to Cart' : 'Out of Stock'}
//                 </button>
//               </div>

//               {/* Features */}
//               <div className="grid grid-cols-2 gap-4 mb-6">
//                 <div className="flex items-center space-x-2 text-sm text-gray-600">
//                   <Truck className="h-4 w-4 text-green-600" />
//                   <span>Free delivery over ₹100</span>
//                 </div>
//                 <div className="flex items-center space-x-2 text-sm text-gray-600">
//                   <Shield className="h-4 w-4 text-green-600" />
//                   <span>Quality guaranteed</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Additional Information */}
//           <div className="border-t border-gray-200 p-8">
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//               {/* Nutrition Facts */}
//               <div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-4">Nutrition Facts</h3>
//                 <div className="bg-gray-50 p-6 rounded-lg">
//                   <div className="grid grid-cols-2 gap-4 mb-4">
//                     <div>
//                       <span className="font-medium">Calories:</span> {product.nutritionFacts.calories}
//                     </div>
//                     <div>
//                       <span className="font-medium">Protein:</span> {product.nutritionFacts.protein}
//                     </div>
//                     <div>
//                       <span className="font-medium">Carbs:</span> {product.nutritionFacts.carbs}
//                     </div>
//                     <div>
//                       <span className="font-medium">Fiber:</span> {product.nutritionFacts.fiber}
//                     </div>
//                   </div>
//                   <div>
//                     <span className="font-medium">Vitamins & Minerals:</span>
//                     <div className="flex flex-wrap gap-2 mt-2">
//                       {product.nutritionFacts.vitamins.map((vitamin, index) => (
//                         <span
//                           key={index}
//                           className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
//                         >
//                           {vitamin}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Health Benefits */}
//               <div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-4">Health Benefits</h3>
//                 <ul className="space-y-2">
//                   {product.benefits.map((benefit, index) => (
//                     <li key={index} className="flex items-start space-x-2">
//                       <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
//                       <span className="text-gray-700">{benefit}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Farmer Information */}
//           <div className="border-t border-gray-200 p-8 bg-gray-50">
//             <h3 className="text-xl font-bold text-gray-900 mb-4">About the Farmer</h3>
//             <div className="flex items-start space-x-4">
//               <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
//                 {product.farmerName.charAt(0)}
//               </div>
//               <div>
//                 <h4 className="font-semibold text-gray-900">{product.farmerName}</h4>
//                 <p className="text-gray-600 mb-2">Organic farming since 2010</p>
//                 <p className="text-gray-700">
//                   {product.farmerName} is committed to sustainable farming practices and 
//                   providing the freshest, highest-quality produce to our community. 
//                   Their farm uses only organic methods and focuses on soil health and biodiversity.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductDetail;
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
  import { useAuth } from "../contexts/AuthContext";

import { Star, Plus, Minus, ShoppingCart, Heart, Truck, Shield, ArrowLeft } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  
  // Simulate user authentication
  // const [isLoggedIn, setIsLoggedIn] = useState(false); // Change this based on your login logic
const { user } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(!!user); // Check if user is logged in
  useEffect(() => {
    // Mock product data
    const mockProduct = {
      id: id || '1',
      name: 'Organic Tomatoes',
      price: 4.99,
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'vegetables',
      farmerId: 'farmer1',
      farmerName: 'Green Valley Farm',
      rating: 4.8,
      reviews: 124,
      description: 'Premium organic tomatoes grown with sustainable farming practices.',
      organic: true,
      inStock: true,
      nutritionFacts: {
        calories: 18,
        protein: '0.9g',
        carbs: '3.9g',
        fiber: '1.2g',
        vitamins: ['Vitamin C', 'Vitamin K', 'Folate', 'Potassium']
      },
      benefits: [
        'Rich in antioxidants like lycopene',
        'Good source of vitamin C and potassium',
        'Low in calories and fat',
        'May help reduce risk of heart disease',
        'Supports healthy skin and immune system'
      ]
    };

    setTimeout(() => {
      setProduct(mockProduct);
      setIsLoading(false);
    }, 1000);
  }, [id]);
  const handleAddToCart = () => {
  // if (!isLoggedIn){
  //   alert("Please log in as a farmer or consumer to add items to your cart.");
  //   navigate("/login");
  //   return;
  // }else{
  if (product) {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        farmerId: product.farmerId,
        farmerName: product.farmerName
      });
    }
    alert(`Added ${quantity} ${product.name} to cart!`);
  }
// }
};


  // const handleAddToCart = () => {
  //   if (!isLoggedIn) {
  //     alert('Please log in first!');
  //     // navigate('/login'); // Redirect to login page
  //     return;
  //   }

  //   if (product) {
  //     for (let i = 0; i < quantity; i++) {
  //       addToCart({
  //         id: product.id,
  //         name: product.name,
  //         price: product.price,
  //         image: product.image,
  //         farmerId: product.farmerId,
  //         farmerName: product.farmerName
  //       });
  //     }
  //     alert(`Added ${quantity} ${product.name} to cart!`); // Corrected alert message
  //   }
  // };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <Link to="/products" className="text-green-600 hover:text-green-500">
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            to="/products"
            className="inline-flex items-center text-green-600 hover:text-green-500 font-medium"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
              {product.organic && (
                <span className="absolute top-4 right-4 bg-green-600 text-white text-sm px-3 py-1 rounded-full">
                  Organic
                </span>
              )}
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`absolute top-4 left-4 p-2 rounded-full ${
                  isFavorite ? 'bg-red-100 text-red-600' : 'bg-white text-gray-400'
                } hover:bg-red-100 hover:text-red-600 transition-colors`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Product Info */}
            <div>
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                <p className="text-lg text-gray-600 mb-2">from {product.farmerName}</p>
                <div className="flex items-center mb-4">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-gray-600">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-3xl font-bold text-green-600">₹{product.price}</span>
                <span className="text-gray-500 ml-2">per lb</span>
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Quantity and Add to Cart */}
              <div className="mb-6">
                <div className="flex items-center space-x-4 mb-4">
                  <label className="text-sm font-medium text-gray-700">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 border-x">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="w-full bg-green-600 text-white py-3 px-6 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Truck className="h-4 w-4 text-green-600" />
                  <span>Free delivery over ₹100</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4 text-green-600" />
                  <span>Quality guaranteed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t border-gray-200 p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Nutrition Facts */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Nutrition Facts</h3>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="font-medium">Calories:</span> {product.nutritionFacts.calories}
                    </div>
                    <div>
                      <span className="font-medium">Protein:</span> {product.nutritionFacts.protein}
                    </div>
                    <div>
                      <span className="font-medium">Carbs:</span> {product.nutritionFacts.carbs}
                    </div>
                    <div>
                      <span className="font-medium">Fiber:</span> {product.nutritionFacts.fiber}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Vitamins & Minerals:</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {product.nutritionFacts.vitamins.map((vitamin, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
                        >
                          {vitamin}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Health Benefits */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Health Benefits</h3>
                <ul className="space-y-2">
                  {product.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-green-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Farmer Information */}
          <div className="border-t border-gray-200 p-8 bg-gray-50">
            <h3 className="text-xl font-bold text-gray-900 mb-4">About the Farmer</h3>
            <div className="flex items-start space-x-4">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                {product.farmerName.charAt(0)}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{product.farmerName}</h4>
                <p className="text-gray-600 mb-2">Organic farming since 2010</p>
                <p className="text-gray-700">
                  {product.farmerName} is committed to sustainable farming practices and 
                  providing the freshest, highest-quality produce to our community. 
                  Their farm uses only organic methods and focuses on soil health and biodiversity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
