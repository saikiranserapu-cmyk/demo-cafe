import React, { useState } from 'react';

// Sample high-fidelity data matching image designs
const menuCategories = ['STARTER', 'MAIN DISHES', 'DESSERTS', 'DRINKS'];

const dishesData = {
  'STARTER': [
    { id: 'starter_1', name: 'STUFFED MUSHROOMS', price: '$25.50', description: 'Flavorful, filled with panko bread crumbs, pine nuts, parsley, sun-tomatoes, and cheese.', image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'appetizer' },
    { id: 'starter_2', name: 'ITALIAN PASTA', price: '$14.50', description: 'Greek yogurt filling instead of a traditional cream cheese one.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=100&auto=format&fit=crop&q=80', isNew: true, modelType: 'pasta' },
    { id: 'starter_3', name: 'TURKEY SANDWICH', price: '$19.50', description: 'Drizzle these colorful sandwich with an easy balsamic for a pop of sweet flavor.', image: 'https://images.unsplash.com/photo-1521390188846-e2a3a97453a0?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'sandwich' },
    { id: 'starter_4', name: 'GREEK SALAD', price: '$18.00', description: 'Crisp cucumbers, vine-ripened tomatoes, red onions, feta cheese, and olives.', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'salad' }
  ],
  'MAIN DISHES': [
    { id: 'main_1', name: 'CYBER RAMEN BOWL', price: '$29.50', description: 'Slow-simmered rich pork broth, soft egg, hand-pulled noodles, and glowing digital nori.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=100&auto=format&fit=crop&q=80', isNew: true, modelType: 'ramen' },
    { id: 'main_2', name: 'ROASTED RIBEYE STEAK', price: '$42.00', description: 'Tender garlic-butter basted ribeye served with roasted baby potatoes and asparagus.', image: 'https://images.unsplash.com/photo-1432139548530-567d155e038b?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'steak' },
    { id: 'main_3', name: 'PAN-SEARED SALMON', price: '$36.00', description: 'Crispy skin salmon over a bed of creamy wild mushroom risotto and lemon zest.', image: 'https://images.unsplash.com/photo-1485962398705-ef6a13c41e8f?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'salmon' }
  ],
  'DESSERTS': [
    { id: 'dessert_1', name: 'GOLD LEAF CHEESECAKE', price: '$18.50', description: 'Creamy New York cheesecake decorated with 24k gold leaf and fresh strawberry coulis.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'cake' },
    { id: 'dessert_2', name: 'CHOCOLATE MOUSSE PILL', price: '$16.00', description: 'Dark chocolate dome with a liquid raspberry core, gold dustings, and sponge crumble.', image: 'https://images.unsplash.com/photo-1508737804141-4c3b688e2546?w=100&auto=format&fit=crop&q=80', isNew: true, modelType: 'mousse' },
    { id: 'dessert_3', name: 'EXOTIC TROPICAL CUPCAKE', price: '$19.00', description: 'A vibrant cupcake infused with tropical fruits, topped with edible gold leaf.', image: './assets/media__1779375791176.jpg', isNew: true, modelType: 'cupcake' }
  ],
  'DRINKS': [
    { id: 'drink_1', name: 'COZY NEON ESPRESSO', price: '$8.50', description: 'Double shot espresso served with glowing holographic steam particles.', image: 'https://images.unsplash.com/photo-151097252790b-a0142a490fdb?w=100&auto=format&fit=crop&q=80', isNew: false, modelType: 'espresso' },
    { id: 'drink_2', name: 'PLASMA MATCHA LATTE', price: '$9.00', description: 'Velvety stone-ground green tea froth whipped with vanilla syrup and oat milk.', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=100&auto=format&fit=crop&q=80', isNew: true, modelType: 'matcha' }
  ]
};

export default function MenuSection({ onDishSelect, currentDishModel, children }) {
  const [activeTab, setActiveTab] = useState('STARTER');

  const handleDishHover = (modelType) => {
    if (onDishSelect) {
      onDishSelect(modelType);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    // Select first dish of this category as active model
    if (dishesData[tab] && dishesData[tab][0] && onDishSelect) {
      onDishSelect(dishesData[tab][0].modelType);
    }
  };

  return (
    <section id="menu" className="section-padding" style={styles.menuSection}>
      {/* 3 Arched Selection Cards (Image 4) */}
      <div className="section-subtitle" style={{ marginBottom: '10px' }}>
        <span>✦</span> Special Fine Dine <span>✦</span>
      </div>
      <h2 className="section-title">Delicious Selections</h2>

      <div className="card-grid">
        {/* Appetizers */}
        <div style={styles.menuCard}>
          <div className="arch-frame card-arch">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?w=400&auto=format&fit=crop&q=80" 
              alt="Appetizers" 
            />
            <div style={styles.cardGoldBorder}></div>
          </div>
          <h3 style={styles.cardTitle}>Appetizers</h3>
          <p style={styles.cardText}>
            Small bites, big flavors — the perfect beginning to your dining experience
          </p>
          <a href="#detailed-menu" onClick={() => handleTabChange('STARTER')} className="view-menu-link">
            View Menu
          </a>
        </div>

        {/* Main Dishes */}
        <div style={styles.menuCard}>
          <div className="arch-frame card-arch">
            <img 
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&auto=format&fit=crop&q=80" 
              alt="Main Dishes" 
            />
            <div style={styles.cardGoldBorder}></div>
          </div>
          <h3 style={styles.cardTitle}>Main Dishes</h3>
          <p style={styles.cardText}>
            Bold flavors and masterful creations for a truly unforgettable main course
          </p>
          <a href="#detailed-menu" onClick={() => handleTabChange('MAIN DISHES')} className="view-menu-link">
            View Menu
          </a>
        </div>

        {/* Desserts */}
        <div style={styles.menuCard}>
          <div className="arch-frame card-arch">
            <img 
              src="https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&auto=format&fit=crop&q=80" 
              alt="Desserts" 
            />
            <div style={styles.cardGoldBorder}></div>
          </div>
          <h3 style={styles.cardTitle}>Desserts</h3>
          <p style={styles.cardText}>
            End your meal on a sweet note with irresistible dessert creations and treats
          </p>
          <a href="#detailed-menu" onClick={() => handleTabChange('DESSERTS')} className="view-menu-link">
            View Menu
          </a>
        </div>
      </div>

      <div id="detailed-menu" style={{ paddingTop: '80px' }}>
        {/* Tab Filters (Image 3) */}
        <h2 className="section-title">Delicious Menu</h2>
        <div style={styles.tabsContainer}>
          {menuCategories.map((category, idx) => (
            <React.Fragment key={category}>
              {idx > 0 && <span style={styles.tabSeparator}>✦</span>}
              <button 
                style={{
                  ...styles.tabButton,
                  ...(activeTab === category ? styles.tabButtonActive : {})
                }}
                onClick={() => handleTabChange(category)}
              >
                {category}
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Two-Column Interactive Menu & 3D Viewer */}
        <div className="grid-2col" style={styles.menuLayout}>
          {/* Left Column: List of Dishes */}
          <div style={styles.dishesList}>
            {dishesData[activeTab].map((dish) => (
              <div 
                key={dish.id} 
                style={{
                  ...styles.dishRow,
                  ...(currentDishModel === dish.modelType ? styles.dishRowHovered : {})
                }}
                onMouseEnter={() => handleDishHover(dish.modelType)}
              >
                {/* Thumbnail Circle */}
                <div style={styles.dishThumbContainer}>
                  <img src={dish.image} alt={dish.name} style={styles.dishThumb} />
                </div>

                <div style={styles.dishInfo}>
                  <div style={styles.dishHeader}>
                    <span style={styles.dishName}>
                      {dish.name}
                      {dish.isNew && <span style={styles.newBadge}>NEW</span>}
                    </span>
                    <div className="dotted-connector"></div>
                    <span style={styles.dishPrice}>{dish.price}</span>
                  </div>
                  <p style={styles.dishDescription}>{dish.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: 3D Showcase Arch */}
          <div style={styles.showcaseColumn}>
            {/* Outline Category Text printed vertically on the side */}
            <div className="vertical-title">
              {activeTab === 'MAIN DISHES' ? 'MAINS' : activeTab}
            </div>

            <div className="arch-frame showcase-arch">
              {children}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const styles = {
  menuSection: {
    backgroundColor: '#0b2721',
    position: 'relative',
    zIndex: 2,
  },
  menuCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '0 10px',
  },
  cardGoldBorder: {
    position: 'absolute',
    inset: '12px',
    borderTopLeftRadius: '1000px',
    borderTopRightRadius: '1000px',
    border: '1px solid #cfa670',
    pointerEvents: 'none',
    opacity: 0.3,
  },
  cardTitle: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '28px',
    color: '#fdfbf7',
    marginBottom: '10px',
    fontWeight: '500',
  },
  cardText: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '14px',
    color: '#a3b8b4',
    lineHeight: '1.6',
    marginBottom: '20px',
    maxWidth: '300px',
  },
  tabsContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '60px',
    flexWrap: 'wrap',
  },
  tabButton: {
    background: 'none',
    border: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '13px',
    fontWeight: '600',
    color: '#a3b8b4',
    letterSpacing: '0.2em',
    cursor: 'pointer',
    paddingBottom: '6px',
    transition: 'all 0.3s ease',
  },
  tabButtonActive: {
    color: '#cfa670',
    borderBottom: '2px solid #cfa670',
  },
  tabSeparator: {
    color: '#cfa670',
    fontSize: '8px',
    opacity: 0.5,
  },
  menuLayout: {
    maxWidth: '1600px',
    margin: '0 auto',
    width: '100%',
    alignItems: 'flex-start',
  },
  dishesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  dishRow: {
    display: 'flex',
    gap: '20px',
    alignItems: 'flex-start',
    padding: '15px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
    backgroundColor: 'transparent',
    cursor: 'pointer',
  },
  dishRowHovered: {
    backgroundColor: 'rgba(12, 42, 35, 0.4)',
    boxShadow: 'inset 0 0 10px rgba(207, 166, 112, 0.1)',
  },
  dishThumbContainer: {
    width: '75px',
    height: '75px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '1.5px solid #cfa670',
    boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
    flexShrink: 0,
  },
  dishThumb: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  dishInfo: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  dishHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  dishName: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '22px',
    fontWeight: '600',
    color: '#fdfbf7',
    letterSpacing: '0.05em',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  newBadge: {
    backgroundColor: '#cfa670',
    color: '#0b2721',
    fontFamily: "'Inter', sans-serif",
    fontSize: '9px',
    fontWeight: '700',
    padding: '2px 6px',
    borderRadius: '2px',
    letterSpacing: '0.05em',
  },
  dishPrice: {
    fontFamily: "'Cormorant Garamond', Georgia, serif",
    fontSize: '20px',
    fontWeight: '600',
    color: '#cfa670',
  },
  dishDescription: {
    fontFamily: "'Inter', sans-serif",
    color: '#a3b8b4',
    fontSize: '14px',
    lineHeight: '1.6',
    textAlign: 'left',
  },
  showcaseColumn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    width: '100%',
  },
};
