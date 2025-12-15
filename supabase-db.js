// Supabase Database Integration Module
// This module provides database functions for vegetables, cart, and orders

// ============================================
// VEGETABLES MODULE
// ============================================

// Get all vegetables from Supabase
async function getAllVegetables() {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            console.warn('Supabase not initialized, falling back to localStorage');
            return getVegetablesFromLocalStorage();
        }

        const { data, error } = await supabase
            .from('vegetables')
            .select('*')
            .order('id', { ascending: true });

        if (error) {
            console.error('Error fetching vegetables from Supabase:', error);
            return getVegetablesFromLocalStorage();
        }

        // Transform data to match expected format
        return data.map(v => ({
            id: v.id,
            nameEn: v.name_en,
            nameTamil: v.name_tamil,
            price: parseFloat(v.price),
            image: v.image
        }));
    } catch (error) {
        console.error('Error in getAllVegetables:', error);
        return getVegetablesFromLocalStorage();
    }
}

// Get vegetable by ID
async function getVegetableById(id) {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            return getVegetableByIdFromLocalStorage(id);
        }

        const { data, error } = await supabase
            .from('vegetables')
            .select('*')
            .eq('id', id)
            .single();

        if (error) {
            console.error('Error fetching vegetable from Supabase:', error);
            return getVegetableByIdFromLocalStorage(id);
        }

        if (!data) return null;

        return {
            id: data.id,
            nameEn: data.name_en,
            nameTamil: data.name_tamil,
            price: parseFloat(data.price),
            image: data.image
        };
    } catch (error) {
        console.error('Error in getVegetableById:', error);
        return getVegetableByIdFromLocalStorage(id);
    }
}

// Add new vegetable
async function addVegetable(vegetableData) {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            throw new Error('Supabase not initialized');
        }

        const { data, error } = await supabase
            .from('vegetables')
            .insert([
                {
                    name_en: vegetableData.nameEn.trim(),
                    name_tamil: vegetableData.nameTamil.trim(),
                    price: parseFloat(vegetableData.price) || 0,
                    image: vegetableData.image || ''
                }
            ])
            .select()
            .single();

        if (error) {
            console.error('Error adding vegetable to Supabase:', error);
            throw error;
        }

        return {
            id: data.id,
            nameEn: data.name_en,
            nameTamil: data.name_tamil,
            price: parseFloat(data.price),
            image: data.image
        };
    } catch (error) {
        console.error('Error in addVegetable:', error);
        throw error;
    }
}

// Update vegetable
async function updateVegetable(id, updateData) {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            throw new Error('Supabase not initialized');
        }

        const updatePayload = {};
        if (updateData.nameEn) updatePayload.name_en = updateData.nameEn.trim();
        if (updateData.nameTamil) updatePayload.name_tamil = updateData.nameTamil.trim();
        if (updateData.price !== undefined) updatePayload.price = parseFloat(updateData.price);
        if (updateData.image !== undefined) updatePayload.image = updateData.image.trim();
        updatePayload.updated_at = new Date().toISOString();

        const { data, error } = await supabase
            .from('vegetables')
            .update(updatePayload)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            console.error('Error updating vegetable in Supabase:', error);
            throw error;
        }

        return {
            id: data.id,
            nameEn: data.name_en,
            nameTamil: data.name_tamil,
            price: parseFloat(data.price),
            image: data.image
        };
    } catch (error) {
        console.error('Error in updateVegetable:', error);
        throw error;
    }
}

// Remove vegetable
async function removeVegetable(id) {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            throw new Error('Supabase not initialized');
        }

        const { error } = await supabase
            .from('vegetables')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Error deleting vegetable from Supabase:', error);
            throw error;
        }

        return true;
    } catch (error) {
        console.error('Error in removeVegetable:', error);
        throw error;
    }
}

// ============================================
// ORDERS MODULE
// ============================================

// Get order history from Supabase
async function getOrderHistory() {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            return getOrderHistoryFromLocalStorage();
        }

        const { data, error } = await supabase
            .from('orders')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching orders from Supabase:', error);
            return getOrderHistoryFromLocalStorage();
        }

        // Transform data to match expected format
        return data.map(o => ({
            orderId: o.order_id,
            date: o.created_at,
            items: o.items,
            total: parseFloat(o.total),
            customerName: o.customer_name,
            customerLocation: o.customer_location,
            transactionId: o.transaction_id,
            status: o.status
        }));
    } catch (error) {
        console.error('Error in getOrderHistory:', error);
        return getOrderHistoryFromLocalStorage();
    }
}

// Save order to Supabase
async function saveOrderToHistory(cartItems, total, customerName, customerLocation, transactionId) {
    try {
        const supabase = getSupabaseClient();
        
        // Get next order ID
        let orderId = 1;
        if (supabase) {
            const { data: lastOrder } = await supabase
                .from('orders')
                .select('order_id')
                .order('order_id', { ascending: false })
                .limit(1)
                .single();
            
            if (lastOrder && lastOrder.order_id) {
                orderId = lastOrder.order_id + 1;
            }
        } else {
            // Fallback to localStorage for order ID
            const history = getOrderHistoryFromLocalStorage();
            orderId = history.length > 0 ? Math.max(...history.map(o => o.orderId)) + 1 : 1;
        }

        const orderData = {
            order_id: orderId,
            customer_name: customerName || 'Not provided',
            customer_location: customerLocation || 'Not provided',
            total: parseFloat(total),
            transaction_id: transactionId || 'Not provided',
            status: 'placed',
            items: cartItems
        };

        if (supabase) {
            const { data, error } = await supabase
                .from('orders')
                .insert([orderData])
                .select()
                .single();

            if (error) {
                console.error('Error saving order to Supabase:', error);
                // Fallback to localStorage
                return saveOrderToHistoryLocalStorage(cartItems, total, customerName, customerLocation, transactionId);
            }
        } else {
            // Fallback to localStorage
            return saveOrderToHistoryLocalStorage(cartItems, total, customerName, customerLocation, transactionId);
        }

        return orderId;
    } catch (error) {
        console.error('Error in saveOrderToHistory:', error);
        // Fallback to localStorage
        return saveOrderToHistoryLocalStorage(cartItems, total, customerName, customerLocation, transactionId);
    }
}

// Delete order from Supabase
async function deleteOrder(orderId) {
    try {
        const supabase = getSupabaseClient();
        if (!supabase) {
            return deleteOrderFromLocalStorage(orderId);
        }

        const { error } = await supabase
            .from('orders')
            .delete()
            .eq('order_id', orderId);

        if (error) {
            console.error('Error deleting order from Supabase:', error);
            return deleteOrderFromLocalStorage(orderId);
        }

        return true;
    } catch (error) {
        console.error('Error in deleteOrder:', error);
        return deleteOrderFromLocalStorage(orderId);
    }
}

// ============================================
// CART MODULE (Still using localStorage for now)
// Cart is typically client-side only, but can be migrated to Supabase if needed
// ============================================

// Cart functions remain in localStorage for now
// They can be migrated to Supabase if you want user-specific carts

// ============================================
// FALLBACK FUNCTIONS (LocalStorage)
// ============================================

// Fallback to localStorage if Supabase is not available
function getVegetablesFromLocalStorage() {
    const stored = localStorage.getItem('vegetables');
    if (stored) {
        return JSON.parse(stored);
    }
    return initialVegetables || [];
}

function getVegetableByIdFromLocalStorage(id) {
    const vegetables = getVegetablesFromLocalStorage();
    return vegetables.find(v => v && v.id === parseInt(id)) || null;
}

function getOrderHistoryFromLocalStorage() {
    try {
        const stored = localStorage.getItem('history');
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        }
    } catch (e) {
        console.error('Error parsing order history from localStorage:', e);
    }
    return [];
}

function saveOrderToHistoryLocalStorage(cartItems, total, customerName, customerLocation, transactionId) {
    const history = getOrderHistoryFromLocalStorage();
    const orderId = history.length > 0 ? Math.max(...history.map(o => o.orderId)) + 1 : 1;
    
    const order = {
        orderId: orderId,
        date: new Date().toISOString(),
        items: JSON.parse(JSON.stringify(cartItems)),
        total: total,
        customerName: customerName || 'Not provided',
        customerLocation: customerLocation || 'Not provided',
        transactionId: transactionId || 'Not provided',
        status: 'placed'
    };
    
    history.push(order);
    localStorage.setItem('history', JSON.stringify(history));
    return orderId;
}

function deleteOrderFromLocalStorage(orderId) {
    const history = getOrderHistoryFromLocalStorage();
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
}

// ============================================
// EXPOSE FUNCTIONS GLOBALLY
// ============================================

// Expose Supabase functions globally for app.js to use
window.getAllVegetablesFromSupabase = getAllVegetables;
window.getVegetableByIdFromSupabase = getVegetableById;
window.addVegetableToSupabase = addVegetable;
window.updateVegetableInSupabase = updateVegetable;
window.removeVegetableFromSupabase = removeVegetable;
window.getOrderHistoryFromSupabase = getOrderHistory;
window.saveOrderToHistoryInSupabase = saveOrderToHistory;
window.deleteOrderFromSupabase = deleteOrder;

