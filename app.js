// ============================================
// PUSHPA VEGETABLES - MAIN JAVASCRIPT MODULE
// ============================================

// ============================================
// 1. VEGETABLE DATA MODULE
// ============================================

// Initial vegetables data with Tamil and English names
// Using local images from the project folder
const initialVegetables = [
    {
        id: 1,
        nameEn: "Tomato",
        nameTamil: "தக்காளி",
        price: 40,
        image: "tomoto.jpg"
    },
    {
        id: 2,
        nameEn: "Onion",
        nameTamil: "வெங்காயம்",
        price: 35,
        image: "onion.jpg"
    },
    {
        id: 3,
        nameEn: "Potato",
        nameTamil: "உருளைக்கிழங்கு",
        price: 30,
        image: "potato.jpg"
    },
    {
        id: 4,
        nameEn: "Carrot",
        nameTamil: "கேரட்",
        price: 50,
        image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop"
    },
    {
        id: 5,
        nameEn: "Cabbage",
        nameTamil: "முட்டைக்கோசு",
        price: 25,
        image: "cabbage.png"
    },
    {
        id: 6,
        nameEn: "Cauliflower",
        nameTamil: "பூக்கோசு",
        price: 45,
        image: "cauliflower.jpg"
    },
    {
        id: 7,
        nameEn: "Brinjal",
        nameTamil: "கத்தரிக்காய்",
        price: 35,
        image: "brinjal.jpg"
    },
    {
        id: 8,
        nameEn: "Ladies Finger",
        nameTamil: "வெண்டைக்காய்",
        price: 40,
        image: "ladies finger.jpg"
    },
    {
        id: 9,
        nameEn: "Beans",
        nameTamil: "பீன்ஸ்",
        price: 60,
        image: "beans.jpg"
    },
    {
        id: 10,
        nameEn: "Cucumber",
        nameTamil: "வெள்ளரிக்காய்",
        price: 30,
        image: "cucumber.jpg"
    },
    {
        id: 11,
        nameEn: "Spinach",
        nameTamil: "கீரை",
        price: 25,
        image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop"
    },
    {
        id: 12,
        nameEn: "Radish",
        nameTamil: "முள்ளங்கி",
        price: 30,
        image: "radish.jpg"
    }
];

// Helper function to encode image paths (handles spaces in filenames)
function encodeImagePath(imagePath) {
    // If it's already a URL (starts with http), return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
        return imagePath;
    }
    // Encode local file paths (handle spaces)
    return encodeURI(imagePath);
}

// Get all vegetables - Uses Supabase if available, falls back to localStorage
async function getAllVegetables() {
    // Check if Supabase functions are available
    if (typeof window.getAllVegetablesFromSupabase === 'function') {
        try {
            const supabase = getSupabaseClient();
            if (supabase) {
                const result = await window.getAllVegetablesFromSupabase();
                if (result && result.length > 0) {
                    // Also save to localStorage as backup
                    localStorage.setItem('vegetables', JSON.stringify(result));
                    return result;
                }
            }
        } catch (error) {
            console.warn('Supabase getAllVegetables failed, using localStorage:', error);
        }
    }
    
    // Fallback to localStorage
    const stored = localStorage.getItem('vegetables');
    if (stored) {
        try {
            const vegetables = JSON.parse(stored);
            if (vegetables && Array.isArray(vegetables) && vegetables.length > 0) {
                // Update cabbage image if it exists and is different
                const cabbage = vegetables.find(v => v.id === 5 && v.nameEn === "Cabbage");
                if (cabbage && cabbage.image !== "cabbage.png") {
                    cabbage.image = "cabbage.png";
                    localStorage.setItem('vegetables', JSON.stringify(vegetables));
                }
                return vegetables;
            }
        } catch (e) {
            console.error('Error parsing vegetables from localStorage:', e);
        }
    }
    
    // Initialize with default vegetables if not exists
    console.log('Initializing vegetables in localStorage');
    localStorage.setItem('vegetables', JSON.stringify(initialVegetables));
    return initialVegetables;
}

// Synchronous wrapper for backward compatibility
function getAllVegetablesSync() {
    try {
        const stored = localStorage.getItem('vegetables');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (e) {
        console.error('Error parsing vegetables from localStorage:', e);
    }
    return initialVegetables || [];
}

// Get vegetable by ID - Uses Supabase if available, falls back to localStorage
async function getVegetableById(id) {
    try {
        if (!id || isNaN(id)) {
            console.warn('Invalid vegetable ID:', id);
            return null;
        }
        
        // Check if Supabase functions are available
        if (typeof window.getVegetableByIdFromSupabase === 'function') {
            try {
                return await window.getVegetableByIdFromSupabase(id);
            } catch (error) {
                console.warn('Supabase getVegetableById failed, using localStorage:', error);
            }
        }
        
        // Fallback to localStorage
        const vegetables = getAllVegetablesSync();
        if (!vegetables || !Array.isArray(vegetables)) {
            console.error('Invalid vegetables data');
            return null;
        }
        return vegetables.find(v => v && v.id === parseInt(id));
    } catch(error) {
        console.error('Error getting vegetable by ID:', error);
        return null;
    }
}

// Synchronous wrapper for backward compatibility
function getVegetableByIdSync(id) {
    try {
        if (!id || isNaN(id)) {
            return null;
        }
        const vegetables = getAllVegetablesSync();
        return vegetables.find(v => v && v.id === parseInt(id)) || null;
    } catch(error) {
        return null;
    }
}

// Save vegetables to localStorage (for fallback)
function saveVegetables(vegetables) {
    localStorage.setItem('vegetables', JSON.stringify(vegetables));
}

// Add new vegetable (Admin) - Uses Supabase if available
async function addVegetable(vegetableData) {
    try {
        if (!vegetableData || !vegetableData.nameEn || !vegetableData.nameTamil) {
            throw new Error('Invalid vegetable data');
        }
        
        // Check if Supabase functions are available
        if (typeof window.addVegetableToSupabase === 'function') {
            try {
                const result = await window.addVegetableToSupabase(vegetableData);
                // Also save to localStorage as backup
                const vegetables = getAllVegetablesSync();
                vegetables.push(result);
                saveVegetables(vegetables);
                return result;
            } catch (error) {
                console.warn('Supabase addVegetable failed, using localStorage:', error);
            }
        }
        
        // Fallback to localStorage
        const vegetables = getAllVegetablesSync();
        const newId = vegetables.length > 0 ? Math.max(...vegetables.map(v => v.id || 0)) + 1 : 1;
        const newVegetable = {
            id: newId,
            nameEn: vegetableData.nameEn.trim(),
            nameTamil: vegetableData.nameTamil.trim(),
            price: parseFloat(vegetableData.price) || 0,
            image: vegetableData.image || ''
        };
        vegetables.push(newVegetable);
        saveVegetables(vegetables);
        return newVegetable;
    } catch(error) {
        console.error('Error adding vegetable:', error);
        throw error;
    }
}

// Update vegetable (Admin) - Uses Supabase if available
async function updateVegetable(id, updateData) {
    try {
        if (!id || isNaN(id)) {
            throw new Error('Invalid vegetable ID');
        }
        
        // Check if Supabase functions are available
        if (typeof window.updateVegetableInSupabase === 'function') {
            try {
                const result = await window.updateVegetableInSupabase(id, updateData);
                // Also update localStorage as backup
                const vegetables = getAllVegetablesSync();
                const index = vegetables.findIndex(v => v && v.id === parseInt(id));
                if (index !== -1) {
                    vegetables[index] = result;
                    saveVegetables(vegetables);
                }
                return result;
            } catch (error) {
                console.warn('Supabase updateVegetable failed, using localStorage:', error);
            }
        }
        
        // Fallback to localStorage
        const vegetables = getAllVegetablesSync();
        const index = vegetables.findIndex(v => v && v.id === parseInt(id));
        if (index !== -1) {
            vegetables[index] = { 
                ...vegetables[index], 
                nameEn: updateData.nameEn?.trim() || vegetables[index].nameEn,
                nameTamil: updateData.nameTamil?.trim() || vegetables[index].nameTamil,
                price: parseFloat(updateData.price) || vegetables[index].price,
                image: updateData.image?.trim() || vegetables[index].image
            };
            saveVegetables(vegetables);
            return vegetables[index];
        } else {
            throw new Error('Vegetable not found');
        }
    } catch(error) {
        console.error('Error updating vegetable:', error);
        throw error;
    }
}

// Remove vegetable (Admin) - Uses Supabase if available
async function removeVegetable(id) {
    try {
        if (!id || isNaN(id)) {
            throw new Error('Invalid vegetable ID');
        }
        
        // Check if Supabase functions are available
        if (typeof window.removeVegetableFromSupabase === 'function') {
            try {
                await window.removeVegetableFromSupabase(id);
                // Also update localStorage
                const vegetables = getAllVegetablesSync();
                const filtered = vegetables.filter(v => v && v.id !== parseInt(id));
                saveVegetables(filtered);
                return true;
            } catch (error) {
                console.warn('Supabase removeVegetable failed, using localStorage:', error);
            }
        }
        
        // Fallback to localStorage
        const vegetables = getAllVegetablesSync();
        const filtered = vegetables.filter(v => v && v.id !== parseInt(id));
        saveVegetables(filtered);
        return true;
    } catch(error) {
        console.error('Error removing vegetable:', error);
        throw error;
    }
}

// ============================================
// 2. CART MODULE
// ============================================

// Get cart from localStorage
function getCart() {
    try {
        const stored = localStorage.getItem('cart');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (e) {
        console.error('Error parsing cart from localStorage:', e);
    }
    return [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Clear cart
function clearCart() {
    localStorage.removeItem('cart');
}

// Add item to cart
async function addToCart(productId, weight, multiplier) {
    try {
        if (!productId || isNaN(productId)) {
            console.error('Invalid product ID:', productId);
            return;
        }
        const product = await getVegetableById(productId);
        if (!product) {
            console.error('Product not found:', productId);
            return;
        }
        const cart = getCart();
        const existingItemIndex = cart.findIndex(
            item => item && item.productId === parseInt(productId) && item.weight === weight
        );
        
        if (existingItemIndex !== -1) {
            // Item already exists, increase quantity
            cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
        } else {
            // New item
            cart.push({
                productId: parseInt(productId),
                weight: weight || 1000,
                multiplier: multiplier || 1,
                quantity: 1
            });
        }
        
        saveCart(cart);
        updateCartCount();
    } catch(error) {
        console.error('Error adding to cart:', error);
    }
}

// Remove item from cart
function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        if (el) el.textContent = totalItems;
    });
}

// ============================================
// 3. DISPLAY VEGETABLES (Home Page)
// ============================================

async function displayVegetables() {
    try {
        console.log('Loading vegetables...');
        const vegetables = await getAllVegetables();
        console.log('Vegetables loaded:', vegetables);
        
        const grid = document.getElementById('vegetables-grid');
        
        if (!grid) {
            console.error('Vegetables grid not found');
            return;
        }
        
        // Show loading state
        grid.innerHTML = '<p style="text-align: center; padding: 2rem;">Loading vegetables...</p>';
        
        if (!vegetables || !Array.isArray(vegetables) || vegetables.length === 0) {
            grid.innerHTML = '<p style="text-align: center; padding: 2rem;">No vegetables available. Please add vegetables in the Admin panel.</p>';
            return;
        }
        
        grid.innerHTML = '';
        
        vegetables.forEach(vegetable => {
            try {
                if (!vegetable || !vegetable.id) {
                    console.warn('Invalid vegetable data:', vegetable);
                    return;
                }
                const card = document.createElement('div');
                card.className = 'vegetable-card';
                card.onclick = () => {
                    window.location.href = `product.html?id=${vegetable.id}`;
                };
                
                // Ensure proper image path encoding
                const imagePath = encodeImagePath(vegetable.image || '');
                
                card.innerHTML = `
                    <img src="${imagePath}" alt="${vegetable.nameEn || 'Vegetable'}" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'300\'%3E%3Crect fill=\'%23ddd\' width=\'300\' height=\'300\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dy=\'.3em\' fill=\'%23999\' font-size=\'18\'%3ENo Image%3C/text%3E%3C/svg%3E'">
                    <div class="vegetable-card-content">
                        <h3>${vegetable.nameEn || 'Unknown'}</h3>
                        <p class="tamil-name">${vegetable.nameTamil || ''}</p>
                        <p class="price">₹${(vegetable.price || 0).toFixed(2)} per kg</p>
                    </div>
                `;
                
                grid.appendChild(card);
            } catch(vegError) {
                console.error('Error displaying vegetable:', vegError, vegetable);
            }
        });
        
        console.log(`Displayed ${vegetables.length} vegetables`);
    } catch(error) {
        console.error('Error in displayVegetables:', error);
        const grid = document.getElementById('vegetables-grid');
        if (grid) {
            grid.innerHTML = '<p style="text-align: center; padding: 2rem; color: #f44336;">Error loading vegetables. Please refresh the page.</p>';
        }
    }
}

// ============================================
// 4. ORDER HISTORY MODULE
// ============================================

// Get order history - Uses Supabase if available, falls back to localStorage
async function getOrderHistory() {
    // Check if Supabase functions are available
    if (typeof window.getOrderHistoryFromSupabase === 'function') {
        try {
            return await window.getOrderHistoryFromSupabase();
        } catch (error) {
            console.warn('Supabase getOrderHistory failed, using localStorage:', error);
        }
    }
    
    // Fallback to localStorage
    const stored = localStorage.getItem('history');
    return stored ? JSON.parse(stored) : [];
}

// Synchronous wrapper for backward compatibility
function getOrderHistorySync() {
    const stored = localStorage.getItem('history');
    return stored ? JSON.parse(stored) : [];
}

// Save order to history and return order ID - Uses Supabase if available
async function saveOrderToHistory(cartItems, total, customerName, customerLocation, transactionId) {
    // Check if Supabase functions are available
    if (typeof window.saveOrderToHistoryInSupabase === 'function') {
        try {
            return await window.saveOrderToHistoryInSupabase(cartItems, total, customerName, customerLocation, transactionId);
        } catch (error) {
            console.warn('Supabase saveOrderToHistory failed, using localStorage:', error);
        }
    }
    
    // Fallback to localStorage
    const history = getOrderHistorySync();
    const orderId = history.length > 0 ? Math.max(...history.map(o => o.orderId)) + 1 : 1;
    
    const order = {
        orderId: orderId,
        date: new Date().toISOString(),
        items: JSON.parse(JSON.stringify(cartItems)), // Deep copy
        total: total,
        customerName: customerName || 'Not provided',
        customerLocation: customerLocation || 'Not provided',
        transactionId: transactionId || 'Not provided', // Store transaction ID for verification
        status: 'placed' // Order status: placed, completed, cancelled
    };
    
    history.push(order);
    localStorage.setItem('history', JSON.stringify(history));
    
    // Return order ID for confirmation page
    return orderId;
}

// Delete order from history - Uses Supabase if available
async function deleteOrder(orderId) {
    try {
        // Check if Supabase functions are available
        if (typeof window.deleteOrderFromSupabase === 'function') {
            try {
                await window.deleteOrderFromSupabase(orderId);
                // Also update localStorage
                const history = getOrderHistorySync();
                const idToDelete = parseInt(orderId, 10);
                const filtered = history.filter(o => {
                    const orderIdNum = parseInt(o.orderId, 10);
                    return orderIdNum !== idToDelete;
                });
                localStorage.setItem('history', JSON.stringify(filtered));
                return filtered;
            } catch (error) {
                console.warn('Supabase deleteOrder failed, using localStorage:', error);
            }
        }
        
        // Fallback to localStorage
        const history = getOrderHistorySync();
        const idToDelete = parseInt(orderId, 10);
        
        if (isNaN(idToDelete)) {
            console.error('Invalid order ID:', orderId);
            return history;
        }
        
        const filtered = history.filter(o => {
            const orderIdNum = parseInt(o.orderId, 10);
            return orderIdNum !== idToDelete;
        });
        
        localStorage.setItem('history', JSON.stringify(filtered));
        return filtered;
    } catch (error) {
        console.error('Error in deleteOrder:', error);
        throw error;
    }
}

// Alias for compatibility
function deleteOrderFromHistory(orderId) {
    return deleteOrder(orderId);
}

// ============================================
// 5. PAYMENT MODULE
// ============================================

// Get UPI ID (configure your UPI ID here)
function getUPIId() {
    // TODO: Replace with your actual UPI ID
    // Format: yourname@paytm, yourname@ybl, yourname@okaxis, etc.
    return 'pushpa@upi'; // Replace with your actual UPI ID
}

function generateQRCode(amount) {
    // UPI QR code URL format
    const upiId = getUPIId();
    const qrData = `upi://pay?pa=${upiId}&am=${amount.toFixed(2)}&cu=INR`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrData)}`;
}

// ============================================
// INITIALIZATION
// ============================================

// Force update vegetables from initial data (useful for updates)
function refreshVegetablesFromInitial() {
    localStorage.setItem('vegetables', JSON.stringify(initialVegetables));
    return initialVegetables;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Make sure vegetables are initialized and updated
    const vegetables = getAllVegetables();
    
    // Force update cabbage image if needed
    const cabbage = vegetables.find(v => v.id === 5 && v.nameEn === "Cabbage");
    if (cabbage) {
        cabbage.image = "cabbage.png";
        saveVegetables(vegetables);
    }
    
    // Update cart count in header
    updateCartCount();
});

