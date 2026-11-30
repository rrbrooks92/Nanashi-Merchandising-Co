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
        description,
        price
    ) 
    { 
        this.id = id;
        this.name = name;
        this.images = images; //nested images srcs and alts
        this.description = description;
        this.price = price;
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
const mainProducts = [
    new ProductItem(
        'Placeholder Item',
        'Item Name',
        [
            {
                src: 'assets/images/placeholder.png', 
                alt: 'Placeholder Picture'
            }
        ], 
        'Item Description',
        0
    )
];

//keeping Products[0] as placeholder, always
const allProducts = [
    new ProductItem(
        'Placeholder Item',
        'Item Name',
        [
            {
                src: 'assets/images/placeholder.png', 
                alt: 'Placeholder Picture'
            }
        ], 
        'Item Description',
        0
    )
];

//this function adds a product to the array of products,
function addProduct(productList, newId, newName, newImages, newDescription, newPrice) {
    if (!newId || !newName || !newImages || !newDescription || !newPrice) {
        console.log('this is the placeholder product, please input arguments');
        return;
}

//check all products
const productAllExists = allProducts.some(product => 
    product.id === newId
);

//check main products
const productMainExists = mainProducts.some(product => 
    product.id === newId
);

//if product exists at all
if (productAllExists) {
    console.log(`Product ${newName} already exists`);
    return;
}

//if product doesn't exist
if (!productAllExists) {const product = new ProductItem(newId, newName, newImages, newDescription, newPrice);
    allProducts.push(product);}

//if product exists at all
if (productMainExists) {
    console.log(`Product ${newName} already exists`);
    return;
}

//if product is being added to popular list
const productListIsMain = mainProducts.every((value, index) => value === productList[index]);

//if product isn't popular, but is desired to be popular
if (!productMainExists && productListIsMain) {const product = new ProductItem(newId, newName, newImages, newDescription, newPrice);
    mainProducts.push(product);}
}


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
    image.className ="float-start me-4 mb-2";

    const name = document.createElement('h2');
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.textContent = product.description;

    const price = document.createElement('p');
    price.textContent = `$${product.price.toFixed(2)}`;

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.textContent = 'View Item';
    addButton.addEventListener('click', () => renderItem(product));
    addButton.addEventListener('click', () => {renderItem(product);
        const trigger = document.querySelector(
            '#nav-tab button[data-bs-target="#Item_Page"]'
        );
        bootstrap.Tab.getOrCreateInstance(trigger).show();
    });
    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    item.appendChild(price);
    item.appendChild(addButton);
    list.appendChild(item);
}

function renderShopProduct(product) {
    const list = document.querySelectorAll('.shopping-products');
        if (!list) {
            return;
        }
    list.forEach((productItem) => {
    const item = document.createElement('li');
    item.className = 'Product col-3';
    const image = document.createElement('img');

    image.src = product.images[0].src;
    image.alt = product.images[0].alt;
    image.className ="float-start me-4 mb-2";

    const name = document.createElement('h2');
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.textContent = product.description;

    const price = document.createElement('p');
    price.textContent = `$${product.price.toFixed(2)}`;

    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.textContent = 'View Item';
    addButton.addEventListener('click', () => {renderItem(product);
        const trigger = document.querySelector(
            '#nav-tab button[data-bs-target="#Item_Page"]'
        );
        bootstrap.Tab.getOrCreateInstance(trigger).show();
    });
    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    item.appendChild(price);
    item.appendChild(addButton);
    productItem.appendChild(item);
    });
}

let selectedProduct = null;
function renderItem(product) {
    const list = document.querySelector('#item');
        if (!list) {
            return;
        }

    list.replaceChildren();

    const item = document.createElement('li');
    item.className = "col-12";
    const image = document.createElement('img');

    image.className = "enlarged";
    image.src = product.images[0].src;
    image.alt = product.images[0].alt;
    

    const imageList = document.createElement('li');
    imageList.className = "itemList d-flex overflow-auto row";

    product.images.forEach((image) => {
        const imageThumb = document.createElement('img');

        imageThumb.className="thumbnail";
        imageThumb.src = image.src;
        imageThumb.alt = image.alt;
        imageList.append(imageThumb);
    });

    const name = document.createElement('h2');
    name.textContent = product.name;
    
    const description = document.createElement('p');
    description.textContent = product.description;

    const price = document.createElement('p');
    price.textContent = `$${product.price.toFixed(2)}`;

    selectedProduct = product;
    const form = document.getElementById('order_form');
    const modal = new bootstrap.Modal(document.getElementById('orderForm'));
    const addButton = document.createElement('button');
    addButton.type = 'button';
    addButton.textContent = 'Order Item';
    addButton.addEventListener('click', () => {
        modal.show();
    });
    const cartButton = document.getElementById('order_form');
    cartButton.addEventListener('submit', (event) => {
        event.preventDefault(); 
        addToCart(selectedProduct);
        form.reset();
        modal.hide();
    });
    item.appendChild(image);
    item.appendChild(imageList);
    item.appendChild(name);
    item.appendChild(description);
    item.appendChild(price);
    item.appendChild(addButton);
    list.appendChild(item);
}

//List of Companies
//Format of Company
//Company[
//  Image,
//  Name,
//  Description
//]
//Tag Calls
//Company - ".Company"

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
}

//keeping Companies[0] as placeholder, always
const Companies = [
    new Company(
        'Placeholder Company',
        [
            {
                src: 'assets/images/companylogo.png', 
                alt: 'Placeholder Picture'
            }
        ], 
        'Kadokawa animation',
        '*disclaimer: this company is not affiliated with us, this is a placeholder company for demonstration purposes only*' 
    )
];

// this function adds a company to the array of companies,
function addCompany(newId, newImage, newName, newDescription) {
    if (!newId || !newName || !newImage || !newDescription) {
        console.log('this is the placeholder company, please input arguments');
        return;
}

const companyExists = Companies.some(company => 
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
    item.className = 'Company col-5';
    const image = document.createElement('img');

    image.src = company.image[0].src;
    image.alt = company.image[0].alt;
    image.className ="float-start me-4 mb-2";

    const name = document.createElement('h2');
    name.textContent = company.name;
    
    const description = document.createElement('p');
    description.textContent = company.description;

    item.appendChild(image);
    item.appendChild(name);
    item.appendChild(description);
    list.appendChild(item);
}

//manually adding new products and companies to store, since no database exists
addProduct(
    mainProducts,
    'test-alpha',
    'Art of Inanis',
    [{ src: 'assets/images/1402431.png', alt: 'Art of Inanis, a popular Vtuber that does art' }],
    'Art by CoCoKiller.',
    480
);

addProduct(
    allProducts,
    'test-beta',
    'Plush toy',
    [{ src: 'assets/images/Plush.jpg', alt: 'picture of a plush toy, from an anime produced by Kadokawa' }],
    'Example of a plush our company could produce.',
    90
);
allProducts.every((product) => { if (product.name === 'test-beta') {let productItem = product; productItem.addImage('jason.jpg', 'picture of a plush Jason Todd produced by DC Comics, with an overfilled chest');}})
addProduct(
    allProducts,
    'test-gamma',
    'Stark figurine',
    [{ src: 'assets/images/Stark.jpg', alt: 'A figurine of Stark from a Frieren: Beyond Journeys End' }],
    'Anime Figures are a popular item for merchandising, and this is an example of one we could produce.',
    45
);
addProduct(
    mainProducts,
    'test-delta',
    'The Fourth Wah',
    [{ src: 'assets/images/1251757.jpg', alt: 'The Fourth Wah.' }],
    'Fan art',
    4
);
// fan art was made by someone who goes by allwifeman on X.
addProduct(
    mainProducts,
    'test-epsilon',
    'Acylic Stand',
    [{ src: 'assets/images/AcrylicStand.png', alt: 'Test Epsilon ' }],
    'Acylic Stand of a character from a popular anime series.',
    10
);
/*Rendering items to store, default to placeholder if field is empty*/
for (const product of mainProducts) {
    if (mainProducts.length > 1) {
        if (product !== mainProducts[0]) {
    renderMainProduct(product);}
    }
    else {renderMainProduct(product);
    }
}
//rendering all products in shopping page
for (const product of allProducts) {
    if (allProducts.length > 1) {
        if (product !== allProducts[0]) {
    renderShopProduct(product);}
    }
    else {renderShopProduct(product);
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
    const givenQuantity = document.getElementById('quantity').value;
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity += parseInt(givenQuantity, 10);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            images: product.images,
            description: product.description,
            quantity: parseInt(givenQuantity, 10),
            price: product.price
        });
    }
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    renderCart();
}

function removeFromCart(productId) {
    const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    const updatedCart = cart.filter(item => item.id !== productId);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updatedCart));
    renderCart();
}

function renderCart() {
    const list = document.querySelector('#cart-items');
    if (!list) {
        return;
    }
    const cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    const emptyMessage = document.querySelector('#empty-cart');
    const totalDisplay = document.querySelector('#cart-total');
    list.replaceChildren();
    let cartTotal = 0;

    cart.forEach(item => {
        const cartItem = document.createElement('li');
        cartItem.className = "Product col-12";
        const image = document.createElement('img');

        image.src = item.images[0].src;
        image.alt = item.images[0].alt;
        image.className ="float-start me-4 mb-2";

        const name = document.createElement('h2');
        name.textContent = item.name;

        const description = document.createElement('p');
        description.textContent = item.description;

        const quantity = document.createElement('p');
        quantity.textContent = `Quantity: ${item.quantity}`;

        const paidPrice = document.createElement('p');
        const itemTotal = item.price * item.quantity;
        cartTotal += itemTotal;
        paidPrice.textContent = `Item total: $${itemTotal.toFixed(2)} ($${item.price.toFixed(2)} each)`;

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'remove-cart-item';
        removeButton.textContent = 'Remove item';
        removeButton.setAttribute('aria-label', `Remove ${item.name} from cart`);
        removeButton.addEventListener('click', () => removeFromCart(item.id));
        
        cartItem.appendChild(image);
        cartItem.appendChild(name);
        cartItem.appendChild(description);
        cartItem.appendChild(quantity);
        cartItem.appendChild(paidPrice);
        cartItem.appendChild(removeButton);
        list.appendChild(cartItem);
    });
    if (emptyMessage) {
        emptyMessage.hidden = cart.length > 0;
    }
    if (totalDisplay) {
        totalDisplay.textContent = `Cart total: $${cartTotal.toFixed(2)}`;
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
let totalPrice = 0;
cart.forEach((item) => totalPrice += item.price * item.quantity);

orders.unshift({
    id: `order-${Date.now()}`,
    items: cart,
    status: 'processing',
    placedAt: new Date().toLocaleString(),
    totalPricePaid: totalPrice
});

localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
localStorage.removeItem(CART_STORAGE_KEY);
localStorage.setItem(CART_STORAGE_KEY, '[]');
renderOrders();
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

        const status = document.createElement('p');
        status.textContent = `Status: ${order.status || 'processing'}`;

        const totalPrice = document.createElement('p');
        totalPrice.textContent = `Total Price Paid: $${order.totalPricePaid.toFixed(2)}`;

        const orderTitle = document.createElement('li');
        orderTitle.className = "Ordered_Item d-flex";
        const orderImage = document.createElement('h2');
        orderImage.className = 'col-4';
        orderImage.textContent = 'Item Image';
        const orderName = document.createElement('h2');
        orderName.className = 'col-4';
        orderName.textContent = 'Item Name';
        const orderDescription = document.createElement('h2');
        orderDescription.className = 'col-4';
        orderDescription.textContent = 'Item Description';
        const orderQuantity = document.createElement('h2');
        orderQuantity.className = 'col-4';
        orderQuantity.textContent = 'Quantity';
        const orderPricePaid = document.createElement('h2');
        orderPricePaid.className = 'col-4';
        orderPricePaid.textContent = 'Price Paid';
        
        orderTitle.append(orderImage, orderName, orderDescription, orderQuantity, orderPricePaid);

        const itemsList = document.createElement('ol');
        itemsList.className = "Ordered_Items overflow-scroll flex-nowrap justify-content-between text-center"
        itemsList.appendChild(orderTitle);

        order.items.forEach(item => {
            const itemOrdered = document.createElement('li');
            itemOrdered.className = "Ordered_Item d-flex";
            const image = document.createElement('img');

            image.src = item.images[0].src;
            image.alt = item.images[0].alt;
            image.className = 'col-4';

            const name = document.createElement('h2');
            name.textContent = item.name;
            name.className = 'col-4';

            const description = document.createElement('p');
            description.textContent = item.description;
            description.className = 'col-4';

            const quantity = document.createElement('p');
            quantity.textContent = `Quantity: ${item.quantity}`;
            quantity.className = 'col-4';

            const pricePaid = document.createElement('p');
            pricePaid.textContent = `Price Paid per Item: $${item.price.toFixed(2)}`;
            pricePaid.className = 'col-4';

            itemOrdered.append(image, name, description, quantity, pricePaid);
            itemsList.appendChild(itemOrdered);
        });

        orderItem.append(title, date, status, itemsList, totalPrice);
        list.appendChild(orderItem);
    });
}

const placeOrderButton = document.querySelector('#place-order');
if (placeOrderButton) {
    placeOrderButton.addEventListener('click', placeOrder);
    placeOrderButton.addEventListener('click', renderCart);
}

const resetStorageButton = document.querySelector('#reset');
if (resetStorageButton) {
    resetStorageButton.addEventListener('click', () => {
        localStorage.removeItem(CART_STORAGE_KEY);
        localStorage.removeItem(ORDERS_STORAGE_KEY);
    });
    resetStorageButton.addEventListener('click', renderCart);
    resetStorageButton.addEventListener('click', renderOrders);
}

renderOrders();
