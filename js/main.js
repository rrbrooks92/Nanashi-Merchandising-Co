//JavaScript

//List of Products
//Format of Products
//Product[
//  Name,
//  Images[
//      commonThumbnail, 
//      altImage1, 
//      altImage2, 
//      ...
//  ],
//  Description
//]

class ProductItem {
    constructor(
        id,
        name, 
        images = [], 
        description
    ) 
    { 
        this.id = id;
        this.name = name;
        this.images = images; //nested images srcs and alts
        this.description = description;
    }

    //adds 1 images src and alt
    addImage(
        src, 
        alt
    ) 
    {
        this.images.push({src, alt});
    }
}

//keeping Products[0] as placeholder, always
const Products = [
    new ProductItem(
        'Placeholder Item',
        'Item Name',
        [
            {
                src: 'assets/images/placeholder.png', 
                alt: 'Placeholder Picture'
            }
        ], 
        'Item Description' 
    )
];

// this function adds a product to the array of products,
function addProduct(newId, newName, newImages, newDescription) {
    if (!newId || !newName || !newImages || !newDescription) {
        console.log('this is the placeholder product, please input arguments');
        return;
}

const productExists = Products.some(product => 
    product.id === newId
);

if (productExists) {
    console.log(`Product ${newName} already exists`);
    return;
}

const product = new ProductItem(newId, newName, newImages, newDescription);
    Products.push(product);}


//Render a product on the main-page catalog.
function renderMainProduct(product) {
    const list = document.querySelector('#main-products');
        if (!list) {
            return;
        }
    const item = document.createElement('li');
    item.className = 'Product col-6';
    const image = document.createElement('img');

    image.src = product.images[0].src;
    image.alt = product.images[0].alt;

    const name = document.createElement('h2');
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.textContent = product.description;

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.textContent = 'Add to Cart';
    addButton.addEventListener('click', () => addToCart(product));
    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    item.appendChild(addButton);
    list.appendChild(item);
}

function renderShopProduct(product) {
    const list = document.querySelector('#shopping-products');
        if (!list) {
            return;
        }
    const item = document.createElement('li');
    item.className = 'Product col-3';
    const image = document.createElement('img');

    image.src = product.images[0].src;
    image.alt = product.images[0].alt;

    const name = document.createElement('h2');
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.textContent = product.description;

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.textContent = 'Add to Cart';
    addButton.addEventListener('click', () => addToCart(product));
    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    item.appendChild(addButton);
    list.appendChild(item);
}

/*adding companies*/
class Company {
    constructor(
        id, 
        image = [], 
        name,
        description
    ) 
    { 
        this.id = id;
        this.name = name;
        this.image = image; //image src and alt
        this.description = description;
    }

    //adds 1 images src and alt
    addImage(
        src, 
        alt
    ) 
    {
        this.images.push({src, alt});
    }
}

//keeping Companies[0] as placeholder, always
const Companies = [
    new Company(
        'Placeholder Company',
        [
            {
                src: 'assets/images/placeholder.png', 
                alt: 'Placeholder Picture'
            }
        ], 
        'Company Name',
        'Company Description' 
    )
];

// this function adds a company to the array of companies,
function addCompany(newId, newImage, newName, newDescription) {
    if (!newId || !newName || !newImage || !newDescription) {
        console.log('this is the placeholder company, please input arguments');
        return;
}

const companyExists = Company.some(company => 
    company.id === newId
);

if (companyExists) {
    console.log(`Company ${newName} already exists`);
    return;
}

const company = new Company(newId, newImage, newName, newDescription);
    Companies.push(company);
    renderCompany(company);
}


//Render company on the main-page company list.
function renderCompany(company) {
    const list = document.querySelector('#companies');
        if (!list) {
            return;
        }
    const item = document.createElement('li');
    item.className = 'Company col-6';
    const image = document.createElement('img');

    image.src = company.image[0].src;
    image.alt = company.image[0].alt;

    const name = document.createElement('h2');
    name.textContent = company.name;
    
    const description = document.createElement('p');
    description.textContent = company.description;

    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    list.appendChild(item);
}

// this is for manually adding products, i threw some pictures in to test it, we can delete them later.
addProduct(
    'test-alpha',
    'Test Alpha',
    [{ src: 'assets/images/1402431.png', alt: 'Alert.' }],
    'this is a regularly scheduled broadcast of the emergency alert system. this is only a test. if this had been an actual emergency, you would have been instructed where to tune in your area for news and official information.'
);

addProduct(
    'test-beta',
    'Test Beta',
    [{ src: 'assets/images/image.png', alt: 'Test Beta' }],
    'Second description'
);
addProduct(
    'test-gamma',
    'Test Gamma',
    [{ src: 'assets/images/tim.png', alt: 'Test Gamma' }],
    'Third description'
);
addProduct(
    'test-delta',
    'Test Delta',
    [{ src: 'assets/images/1251757.jpg', alt: 'The Fourth Wah.' }],
    'Fourth description'
);
// the breakpoint you set up for the grid is working perfectly. 
addProduct(
    'test-epsilon',
    'Test Epsilon',
    [{ src: 'assets/images/51757.jpg', alt: 'Test Epsilon ' }],
    'Fifth description'
);
/*Rendering items to store, default to placeholder if field is empty*/
for (const product of Products) {
    if (Products.length > 1) {
        if (product !== Products[0]) {
    renderMainProduct(product);
    renderShopProduct(product);}
    }
    else {renderMainProduct(product);
        renderShopProduct(product);
    }
}
/*Rendering Companies to Welcome Page*/
for (const company of Companies) {
    if (Companies.length > 1) {
        if (company !== Companies[0]) {
    renderCompany(company);}
    }
    else {renderCompany(company);}
}
// defining a cart storage key to use in localStorage for saving cart items,
// added in a function to add items to the cart and a function to render the cart items on the page.
const CART_STORAGE_KEY = 'nanashi_cart';

function addToCart(product) {
    const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            images: product.images,
            description: product.description,
            alt: product.images[0].alt,
            quantity: 1
        });
    }
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function renderCart() {
    const list = document.querySelector('#cart-items');
    if (!list) {
        return;
    }
    const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    const emptyMessage = document.querySelector('#empty-cart');
    list.replaceChildren();

    cart.forEach(item => {
        const row = document.createElement('li');

        const image = document.createElement('img');
        image.src = `../${item.images[0].src}`;
        image.alt = item.alt;

        const name = document.createElement('h2');
        name.textContent = item.name;

        const description = document.createElement('p');
        description.textContent = item.description;

        const quantity = document.createElement('p');
        quantity.textContent = `Quantity: ${item.quantity}`;
        
        row.appendChild(image);
        row.appendChild(name);
        row.appendChild(description);
        row.appendChild(quantity);
        list.appendChild(row);
    });
    if (emptyMessage) {
        emptyMessage.hidden = cart.length > 0;
    }
}

renderCart();
// listener for the place order button.
const ORDERS_STORAGE_KEY = 'nanashi_orders'; 

function placeOrder() {
    const cart =  JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    if (cart.length === 0) {
        return;
    }

const orders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY)) || [];

orders.unshift({
    id: `order-${Date.now()}`,
    items: cart,
    status: 'processing',
    placedAt: new Date().toLocaleString()
});

localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
localStorage.removeItem(CART_STORAGE_KEY);
localStorage.setItem(CART_STORAGE_KEY, '[]');
window.location.href = 'orderstatus.html';
}

function renderOrders() {
    const list = document.querySelector('#order-list');
    if (!list) {
        return;
    }

    const orders = JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY) || '[]');
    const emptyMessage = document.querySelector('#no-orders');
    list.replaceChildren();

    if (emptyMessage) {
        emptyMessage.hidden = orders.length > 0;
    }

    orders.forEach(order => {
        const orderItem = document.createElement('li');

        const title = document.createElement('h2');
        title.textContent = `Order ID: ${order.id}`;

        const date = document.createElement('p');
        date.textContent = `Placed At: ${order.placedAt}`;

        const itemsList = document.createElement('ul');

        order.items.forEach(item => {
            const row = document.createElement('li');

            const image = document.createElement('img');
            image.src = `../${item.images[0].src}`;
            image.alt = item.alt;

            const name = document.createElement('h3');
            name.textContent = item.name;

            const quantity = document.createElement('p');
            quantity.textContent = `Quantity: ${item.quantity}`;

            row.append(image, name, quantity);
            itemsList.appendChild(row);
        });

        orderItem.append(title, date, itemsList);
        list.appendChild(orderItem);
    });
}

const placeOrderButton = document.querySelector('#place-order');
if (placeOrderButton) {
    placeOrderButton.addEventListener('click', placeOrder);
}

renderOrders();

//List of Companies
//Format of Company
//Company[
//  Image,
//  Name,
//  Description
//]
//Tag Calls
//Company - ".Company"