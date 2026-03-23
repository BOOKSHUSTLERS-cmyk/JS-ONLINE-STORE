// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // --- PART 1: LOGIC FOR INDEX.HTML (Adding to Cart) ---
    const addToCartButtons = document.querySelectorAll('button');

    addToCartButtons.forEach(button => {
        if (button.innerText === "Add to Cart") {
            button.addEventListener('click', (e) => {
                // Find the parent container (the div around the product)
                const productDiv = e.target.parentElement;
                
                // Extract details from the specific product div
                const product = {
                    name: productDiv.querySelector('h4').innerText,
                    price: productDiv.querySelector('p').innerText.replace('$', ''),
                    image: productDiv.querySelector('img').src,
                    id: new Date().getTime() // Unique ID for deletion later
                };

                addToLocalStorage(product);
                updateCartCount();
                alert('Product added to cart!');
            });
        }
    });

    function addToLocalStorage(product) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // --- PART 2: LOGIC FOR CART.HTML (Displaying Items) ---
    const cartContainer = document.getElementById('cart-container');
    const cartTotalElement = document.getElementById('cart-total');

    if (cartContainer) {
        renderCart();
    }

    function renderCart() {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cartContainer.innerHTML = ''; // Clear previous content
        let total = 0;

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cart.forEach((item, index) => {
                total += parseFloat(item.price);
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.style = "display: flex; align-items: center; border-bottom: 1px solid #ccc; padding: 10px;";
                
                cartItem.innerHTML = `
                    <img src="${item.image}" width="50" style="margin-right: 20px;">
                    <div style="flex-grow: 1;">
                        <h4>${item.name}</h4>
                        <p>$${item.price}</p>
                    </div>
                    <button onclick="removeItem(${index})" style="background: red; color: white; border: none; padding: 5px 10px; cursor: pointer;">Remove</button>
                `;
                cartContainer.appendChild(cartItem);
            });
        }
        
        if (cartTotalElement) {
            cartTotalElement.innerText = total.toFixed(2);
        }
    }

    // --- PART 3: SHARED UTILITIES ---
    function updateCartCount() {
        const countSpan = document.getElementById('cart-count');
        if (countSpan) {
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            countSpan.innerText = cart.length;
        }
    }

    // Function to remove item (defined globally so button onclick can find it)
    window.removeItem = (index) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    };

    // Initial count update on page load
    updateCartCount();

//--- PART 4: LOGIC FOR CHECKOUT.HTML ---
const checkoutForm = document.getElementById('checkout-form');

if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
        // Prevent the page from refreshing automatically
        e.preventDefault();

        // 1. Get Form Values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const address = document.getElementById('address').value;
        const errorMessage = document.getElementById('error-message');

        // 2. Simple Validation
        if (name === "" || email === "" || address === "") {
            errorMessage.innerText = "Please fill in all required fields.";
            errorMessage.style.color = "red";
            return;
        }

        // 3. Check if the cart is actually empty before ordering
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            alert("Your cart is empty! Add some items before checking out.");
            window.location.href = "index.html";
            return;
        }

        // 4. Confirm Order & Clear Cart
        alert('Thank you! Your order has been placed successfully.');
        
        // This "empties" the cart in the browser storage
        localStorage.removeItem('cart'); 

        // 5. Redirect back to Home Page
        window.location.href = "index.html";
    });
} });

