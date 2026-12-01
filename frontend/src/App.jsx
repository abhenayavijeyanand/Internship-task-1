import { useEffect, useState } from 'react';
import axios from 'axios';
import Card from './components/Card';

// ==========================================
// New Enhanced Global Theme & Layout
// ==========================================
const theme = {
  colors: {
    primary: '#14b8a6', // Teal
    primaryDark: '#0d9488',
    background: '#f9fafb', // Very light gray
    textPrimary: '#1f2937',
    textSecondary: '#6b7280',
    cardBg: '#ffffff',
    border: '#e5e7eb',
    danger: '#ef4444',
    shadowColor: 'rgba(20, 184, 166, 0.3)' // Teal tint for main shadows
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    xxl: '64px'
  },
  borderRadius: {
    md: '12px',
    lg: '16px'
  },
  // Softer, modern box-shadows
  shadow: '0 10px 30px -10px rgba(20, 184, 166, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.03)'
};

// Define keyframes as a string literal to inject into <style> tag
const spinnerKeyframes = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const styles = {
  wrapper: {
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
    color: theme.colors.textPrimary,
    backgroundColor: theme.colors.background,
    minHeight: '100vh',
    paddingBottom: theme.spacing.xxl
  },
  // 1. Glassmorphism Header
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backgroundColor: 'rgba(249, 250, 251, 0.85)', // Semi-transparent background
    backdropFilter: 'blur(10px)', // The frosted glass effect
    borderBottom: `1px solid ${theme.colors.border}`,
    marginBottom: theme.spacing.xl,
  },
  headerContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `${theme.spacing.md} ${theme.spacing.lg}`,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '800',
    margin: 0,
    background: `linear-gradient(to right, ${theme.colors.primary}, ${theme.colors.primaryDark})`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.03em'
  },
  badge: {
    backgroundColor: theme.colors.primary,
    color: 'white',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '700',
    boxShadow: '0 4px 10px rgba(20, 184, 166, 0.3)'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: `0 ${theme.spacing.lg}`
  },
  // 2. Enhanced Form Area
  formSection: {
    backgroundColor: theme.colors.cardBg,
    padding: theme.spacing.xl,
    borderRadius: theme.borderRadius.lg,
    boxShadow: theme.shadow, // Apply the impressive shadow
    marginBottom: theme.spacing.xl,
    display: 'flex',
    gap: theme.spacing.md,
    flexWrap: 'wrap',
    border: `1px solid ${theme.colors.border}`
  },
  inputGroup: {
    flex: '1 1 200px',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xs,
  },
  input: {
    padding: '12px 16px',
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.borderRadius.md,
    fontSize: '1rem',
    backgroundColor: '#ffffff',
    color: '#111827',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    outline: 'none'
  },
  // Input Focus state for better UX
  inputFocus: {
    borderColor: theme.colors.primary,
    boxShadow: '0 0 0 3px rgba(20, 184, 166, 0.2)'
  },
  button: {
    padding: '12px 24px',
    backgroundColor: theme.colors.primary,
    color: 'white',
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: '1rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'background-color 0.2s, transform 0.1s',
    alignSelf: 'flex-end', // Align with inputs on wrap
  },
  buttonHover: {
    backgroundColor: theme.colors.primaryDark,
  },
  buttonActive: {
    transform: 'scale(0.98)' // Click effect
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: theme.spacing.lg,
  },
  // 3. Animated Loading Spinner
  spinnerContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.xxl,
    color: theme.colors.textSecondary
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: `4px solid ${theme.colors.border}`,
    borderTop: `4px solid ${theme.colors.primary}`,
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
    marginBottom: theme.spacing.md
  },
  statusMessage: {
    textAlign: 'center',
    padding: theme.spacing.xl,
    color: theme.colors.textSecondary,
    fontSize: '1.1rem',
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.lg,
    border: `1px solid ${theme.colors.border}`
  },
  error: {
    color: theme.colors.danger,
    textAlign: 'center',
    padding: theme.spacing.md,
    backgroundColor: '#fee2e2',
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.md,
    fontWeight: '600',
    border: '1px solid #fecaca'
  }
};

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', category: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Track which input is focused for special styling
  const [focusedInput, setFocusedInput] = useState(null);

  const fetchProducts = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await axios.get(`${API_BASE_URL}/products`);
      setProducts(res.data);
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Could not connect to the product server. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    const { name, price, category } = formData;

    if (!name || !price || isNaN(price) || parseFloat(price) < 0) {
      alert('Please enter a valid Name and a positive Price.');
      return;
    }

    const tempId = 'temp-' + Date.now();
    const optimisticProduct = {
      _id: tempId,
      name,
      price: parseFloat(price),
      category: category || 'Uncategorized'
    };

    const previousProducts = [...products];
    setProducts([optimisticProduct, ...products]);

    try {
      const res = await axios.post(`${API_BASE_URL}/products`, {
        name,
        price: parseFloat(price),
        category: category || 'Uncategorized'
      });

      setProducts((prev) =>
        prev.map((item) => (item._id === tempId ? res.data : item))
      );
      setFormData({ name: '', price: '', category: '' });
    } catch (err) {
      console.error('Add error:', err);
      alert('Failed to add product on the server.');
      setProducts(previousProducts);
    }
  };

  const handleDeleteProduct = async (id) => {
    const originalProducts = [...products];
    setProducts(products.filter((p) => p._id !== id));

    try {
      await axios.delete(`${API_BASE_URL}/products/${id}`);
    } catch (err) {
      console.error('Delete error:', err);
      alert('Failed to delete product.');
      setProducts(originalProducts);
    }
  };

  // Button state handlers for impressive hover/active effects
  const [addBtnState, setAddBtnState] = useState('idle');

  return (
    <div style={styles.wrapper}>
      {/* Inject keyframes for spinner */}
      <style>{spinnerKeyframes}</style>

      {/* 1. Glassmorphism Header */}
      <div style={styles.header}>
        <div style={styles.headerContainer}>
          <h1 style={styles.title}>Product Studio </h1>
          <span style={styles.badge}>{products.length} curated items</span>
        </div>
      </div>

      <main style={styles.main}>
        {/* 2. Enhanced Form Section */}
        <form onSubmit={handleAddProduct} style={styles.formSection}>
          <div style={styles.inputGroup}>
            <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('name')}
              onBlur={() => setFocusedInput(null)}
              placeholder="e.g., Artisan Ceramic Mug"
              style={{ ...styles.input, ...(focusedInput === 'name' ? styles.inputFocus : {}) }}
              required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Price (₹) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('price')}
              onBlur={() => setFocusedInput(null)}
              placeholder="e.g., 1499"
              style={{ ...styles.input, ...(focusedInput === 'price' ? styles.inputFocus : {}) }}
              required
              min="0"
              step="1"
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={{ fontWeight: '600', fontSize: '0.9rem' }}>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              onFocus={() => setFocusedInput('category')}
              onBlur={() => setFocusedInput(null)}
              placeholder="e.g., Home Goods"
              style={{ ...styles.input, ...(focusedInput === 'category' ? styles.inputFocus : {}) }}
            />
          </div>
          <button
            type="submit"
            style={{ ...styles.button, ...(addBtnState === 'hover' ? styles.buttonHover : {}), ...(addBtnState === 'active' ? styles.buttonActive : {}) }}
            onMouseEnter={() => setAddBtnState('hover')}
            onMouseLeave={() => setAddBtnState('idle')}
            onMouseDown={() => setAddBtnState('active')}
            onMouseUp={() => setAddBtnState('hover')}
          >
            Add to Collection
          </button>
        </form>

        {error && <div style={styles.error}>{error}</div>}

        {/* 3. Animated Loading State */}
        {loading ? (
          <div style={styles.spinnerContainer}>
            <div style={styles.spinner}></div>
            <p>Loading beautiful things...</p>
          </div>
        ) : products.length === 0 && !error ? (
          <div style={styles.statusMessage}>Your collection is empty. Add your first product above!</div>
        ) : (
          <div style={styles.grid}>
            {products.map((item) => (
              <Card
                key={item._id}
                title={item.name}
                subtitle={`₹${Number(item.price).toLocaleString('en-IN')}`} // Nicer number formatting
                meta={item.category}
                onDelete={() => handleDeleteProduct(item._id)}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;