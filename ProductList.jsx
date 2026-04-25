import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import { Link } from 'react-router-dom';
import './App.css';

const plantsData = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Spider Plant', price: 12.99, description: 'Great for beginners, removes toxins.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Hierbabuena_0611_Revised.jpg/800px-Hierbabuena_0611_Revised.jpg' },
      { name: 'Peace Lily', price: 14.99, description: 'Elegant white blooms, air purifier.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Spathiphyllum_cochlearispathum_RTBG.jpg/800px-Spathiphyllum_cochlearispathum_RTBG.jpg' },
      { name: 'Snake Plant', price: 15.99, description: 'Low maintenance, converts CO2 at night.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg/800px-Snake_Plant_%28Sansevieria_trifasciata_%27Laurentii%27%29.jpg' },
      { name: 'Boston Fern', price: 11.99, description: 'Lush fronds, adds humidity to air.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Boston_fern_Nephrolepis_exaltata.jpg/800px-Boston_fern_Nephrolepis_exaltata.jpg' },
      { name: 'Rubber Plant', price: 18.99, description: 'Bold leaves, removes formaldehyde.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Ficus_elastica_26042012.jpg/800px-Ficus_elastica_26042012.jpg' },
      { name: 'Aloe Vera', price: 9.99, description: 'Healing gel, cleans indoor air.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Aloe_vera_flower_inset.png/800px-Aloe_vera_flower_inset.png' },
    ],
  },
  {
    category: 'Tropical Plants',
    plants: [
      { name: 'Monstera', price: 24.99, description: 'Iconic split leaves, tropical vibes.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Monstera_deliciosa1.jpg/800px-Monstera_deliciosa1.jpg' },
      { name: 'Bird of Paradise', price: 29.99, description: 'Dramatic foliage, stunning blooms.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Strelitzia_reginae_at_BotGarden1.jpg/800px-Strelitzia_reginae_at_BotGarden1.jpg' },
      { name: 'Pothos', price: 8.99, description: 'Trailing vines, thrives anywhere.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Epipremnum_aureum_31082012.jpg/800px-Epipremnum_aureum_31082012.jpg' },
      { name: 'Philodendron', price: 16.99, description: 'Heart-shaped leaves, easy grower.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Philodendron_hederaceum_-_Heartleaf_philodendron_%283%29.jpg/800px-Philodendron_hederaceum_-_Heartleaf_philodendron_%283%29.jpg' },
      { name: 'Anthurium', price: 21.99, description: 'Waxy red blooms, long-lasting.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Anthurium_andraeanum_ry.jpg/800px-Anthurium_andraeanum_ry.jpg' },
      { name: 'Palm Tree', price: 27.99, description: 'Brings the tropics indoors.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty.jpg/800px-24701-nature-natural-beauty.jpg' },
    ],
  },
  {
    category: 'Succulents & Cacti',
    plants: [
      { name: 'Echeveria', price: 6.99, description: 'Rosette shaped, drought tolerant.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Echeveria_colorata.jpg/800px-Echeveria_colorata.jpg' },
      { name: 'Cactus Mix', price: 7.99, description: 'Variety of desert cacti.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Gymnocalycium_mihanovichii_friedrichii_RB.jpg/800px-Gymnocalycium_mihanovichii_friedrichii_RB.jpg' },
      { name: 'Haworthia', price: 8.49, description: 'Compact, zebra-striped leaves.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Starr_010309-0501_Haworthia_attenuata.jpg/800px-Starr_010309-0501_Haworthia_attenuata.jpg' },
      { name: 'Jade Plant', price: 10.99, description: 'Symbol of good luck, long-lived.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Jade_plant.jpg/800px-Jade_plant.jpg' },
      { name: 'Prickly Pear', price: 9.49, description: 'Flat pads, edible fruit.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Prickly_pear_cactus_in_texas.jpg/800px-Prickly_pear_cactus_in_texas.jpg' },
      { name: 'Sedum', price: 5.99, description: 'Ground cover, star-shaped flowers.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Sedum_spathulifolium_crop.jpg/800px-Sedum_spathulifolium_crop.jpg' },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [addedItems, setAddedItems] = useState({});

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedItems(prev => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div className="product-list-page">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">🌿 Paradise Nursery</Link>
        <ul className="navbar-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Plants</Link></li>
          <li>
            <Link to="/cart" className="cart-icon">
              🛒
              {totalCartItems > 0 && (
                <span className="cart-badge">{totalCartItems}</span>
              )}
            </Link>
          </li>
        </ul>
      </nav>

      {plantsData.map((category) => (
        <div key={category.category} className="category-section">
          <h2 className="category-title">{category.category}</h2>
          <div className="products-grid">
            {category.plants.map((plant) => (
              <div key={plant.name} className="product-card">
                <img src={plant.image} alt={plant.name} />
                <div className="product-info">
                  <h3 className="product-name">{plant.name}</h3>
                  <p className="product-description">{plant.description}</p>
                  <p className="product-price">${plant.price.toFixed(2)}</p>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(plant)}
                    disabled={addedItems[plant.name]}
                  >
                    {addedItems[plant.name] ? '✓ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
