let inventory = JSON.parse(localStorage.getItem('inventory')) || [
    // Herramientas
    {id: 1, name: 'Needle-nose pliers', quantity: 2, price: 15.99, category: 'tools', assignee: 'Eva'},
    {id: 2, name: 'Phillips screwdriver 1x80', quantity: 3, price: 8.50, category: 'tools', assignee: 'Adrian R.'},
    {id: 3, name: 'Phillips screwdriver 2x100', quantity: 2, price: 9.75, category: 'tools', assignee: 'Adrian R.'},
    {id: 4, name: 'Pliers', quantity: 4, price: 12.30, category: 'tools', assignee: 'Adrian G.'},
    {id: 5, name: 'Cúter', quantity: 6, price: 5.25, category: 'tools', assignee: 'Rocio'},
    
    // Cintas y Adhesivos
    {id: 6, name: '12mm yellow printer tape', quantity: 15, price: 3.99, category: 'tapes', assignee: 'Itziar', location: 'Decom Cabinet'},
    {id: 7, name: '12mm white printer tape', quantity: 12, price: 3.99, category: 'tapes', assignee: 'Itziar', location: 'Decom Cabinet'},
    {id: 8, name: '24mm yellow printer tape', quantity: 8, price: 5.50, category: 'tapes', assignee: 'Raquel', location: 'Decom Cabinet'},
    {id: 9, name: '24mm red printer tape', quantity: 6, price: 5.50, category: 'tapes', assignee: 'Raquel', location: 'Decom Cabinet'},
    {id: 10, name: 'Packing tape', quantity: 25, price: 2.75, category: 'tapes', assignee: 'Eva', location: 'Decom Cabinet'},
    {id: 11, name: 'Red tape', quantity: 18, price: 4.20, category: 'tapes', assignee: 'Adrian R.', location: 'Decom Cabinet'},
    {id: 12, name: 'White tape', quantity: 20, price: 4.20, category: 'tapes', assignee: 'Adrian G.', location: 'Decom Cabinet'},
    {id: 13, name: 'Blue Security Tape', quantity: 14, price: 6.80, category: 'tapes', assignee: 'Rocio', location: 'Decom Cabinet'},
    {id: 14, name: 'Basic Carton Sealing Tape', quantity: 30, price: 3.45, category: 'tapes', assignee: 'Itziar', location: 'Decom Cabinet'},
    
    // Baterías
    {id: 15, name: 'Batteries (AAA) VFL cart', quantity: 24, price: 8.99, category: 'batteries', assignee: 'Raquel'},
    {id: 16, name: 'Batteries (AA) VFL Storm cart', quantity: 18, price: 9.50, category: 'batteries', assignee: 'Eva'},
    {id: 17, name: 'Batteries (6F22)', quantity: 12, price: 12.75, category: 'batteries', assignee: 'Adrian R.'},
    
    // Limpieza
    {id: 18, name: 'Cleaners LC', quantity: 8, price: 15.60, category: 'cleaning', assignee: 'Adrian G.', location: 'Decom Cabinet'},
    {id: 19, name: 'Cleaners MPO', quantity: 6, price: 18.90, category: 'cleaning', assignee: 'Rocio', location: 'Decom Cabinet'},
    {id: 20, name: 'Cleaning wipes', quantity: 35, price: 4.25, category: 'cleaning', assignee: 'Itziar', location: 'Decom Cabinet'},
    {id: 21, name: 'Thermal paste', quantity: 4, price: 22.50, category: 'cleaning', assignee: 'Raquel', location: 'Decom Cabinet'},
    
    // Bolsas y Contenedores
    {id: 22, name: 'SW Bags', quantity: 45, price: 1.20, category: 'bags', assignee: 'Eva'},
    {id: 23, name: 'Medium Bags (Media)', quantity: 28, price: 1.85, category: 'bags', assignee: 'Adrian R.'},
    {id: 24, name: 'Small bag (Media)', quantity: 32, price: 1.45, category: 'bags', assignee: 'Adrian G.'},
    
    // Conectores y Sensores
    {id: 25, name: 'MPO loopback', quantity: 5, price: 45.80, category: 'connectors', assignee: 'Rocio'},
    {id: 26, name: 'LC loopback', quantity: 7, price: 35.60, category: 'connectors', assignee: 'Itziar'},
    {id: 27, name: 'Infrared sensor', quantity: 3, price: 89.99, category: 'connectors', assignee: 'Raquel'},
    
    // Oficina
    {id: 28, name: 'Pen', quantity: 25, price: 0.85, category: 'office', assignee: 'Eva'},
    {id: 29, name: 'Marker', quantity: 18, price: 1.25, category: 'office', assignee: 'Adrian R.'},
    {id: 30, name: 'Cable ties', quantity: 150, price: 0.15, category: 'office', assignee: 'Adrian G.'}
];

const productForm = document.getElementById('productForm');
const inventoryBody = document.getElementById('inventoryBody');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const assigneeFilter = document.getElementById('assigneeFilter');
const locationFilter = document.getElementById('locationFilter');
const totalProducts = document.getElementById('totalProducts');
const totalValue = document.getElementById('totalValue');

productForm.addEventListener('submit', addProduct);
searchInput.addEventListener('input', filterProducts);
categoryFilter.addEventListener('change', filterProducts);
assigneeFilter.addEventListener('change', filterProducts);
locationFilter.addEventListener('change', filterProducts);

const categoryColors = {
    tools: '#4CAF50',
    tapes: '#FF9800', 
    batteries: '#2196F3',
    cleaning: '#9C27B0',
    bags: '#795548',
    connectors: '#F44336',
    office: '#607D8B'
};

function addProduct(e) {
    e.preventDefault();
    
    const name = document.getElementById('productName').value;
    const quantity = parseInt(document.getElementById('productQuantity').value);
    const price = parseFloat(document.getElementById('productPrice').value);
    
    const existingProduct = inventory.find(item => item.name.toLowerCase() === name.toLowerCase());
    
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        inventory.push({
            id: Date.now(),
            name,
            quantity,
            price,
            category: 'office',
            assignee: 'Sin asignar'
        });
    }
    
    saveInventory();
    renderInventory();
    productForm.reset();
}

function deleteProduct(id) {
    inventory = inventory.filter(item => item.id !== id);
    saveInventory();
    renderInventory();
}

function editProduct(id) {
    const product = inventory.find(item => item.id === id);
    if (product) {
        document.getElementById('productName').value = product.name;
        document.getElementById('productQuantity').value = product.quantity;
        document.getElementById('productPrice').value = product.price;
        deleteProduct(id);
    }
}

function renderInventory(products = inventory) {
    inventoryBody.innerHTML = '';
    
    products.forEach(product => {
        const row = document.createElement('tr');
        const total = (product.quantity * product.price).toFixed(2);
        const categoryColor = categoryColors[product.category] || '#666';
        
        row.innerHTML = `
            <td>${product.name}</td>
            <td><span class="category-badge" style="background: ${categoryColor}">${getCategoryName(product.category)}</span></td>
            <td>${product.quantity}</td>
            <td>$${product.price.toFixed(2)}</td>
            <td><span class="assignee-badge">${product.assignee}</span></td>
            <td><span class="location-badge">${product.location || 'Sin ubicación'}</span></td>
            <td>$${total}</td>
            <td class="actions">
                <button class="btn-edit" onclick="editProduct(${product.id})">Editar</button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})">Eliminar</button>
            </td>
        `;
        
        inventoryBody.appendChild(row);
    });
    
    updateSummary(products);
}

function getCategoryName(category) {
    const names = {
        tools: 'Herramientas',
        tapes: 'Cintas',
        batteries: 'Baterías',
        cleaning: 'Limpieza',
        bags: 'Bolsas',
        connectors: 'Conectores',
        office: 'Oficina'
    };
    return names[category] || category;
}

function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const categoryTerm = categoryFilter.value;
    const assigneeTerm = assigneeFilter.value;
    const locationTerm = locationFilter.value;
    
    const filtered = inventory.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryTerm || product.category === categoryTerm;
        const matchesAssignee = !assigneeTerm || product.assignee === assigneeTerm;
        const matchesLocation = !locationTerm || product.location === locationTerm;
        
        return matchesSearch && matchesCategory && matchesAssignee && matchesLocation;
    });
    
    renderInventory(filtered);
}

function updateSummary(products) {
    const total = products.reduce((sum, product) => sum + (product.quantity * product.price), 0);
    totalProducts.textContent = products.length;
    totalValue.textContent = total.toFixed(2);
}

function saveInventory() {
    localStorage.setItem('inventory', JSON.stringify(inventory));
}

// Cargar inventario al iniciar
renderInventory();