// Automatically highlight the current page in the navigation
document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll(".nav-links a");
    const currentUrl = window.location.href;
    
    links.forEach(link => {
        if(currentUrl.includes(link.getAttribute("href"))) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});

// Function to save item details and redirect to billing
function initiateCheckout(itemName, price) {
    localStorage.setItem('checkoutItem', itemName);
    localStorage.setItem('checkoutPrice', price);
    window.location.href = 'billing.html';
}

// Function to load details onto the billing page
function loadBillingDetails() {
    const itemName = localStorage.getItem('checkoutItem');
    const itemPrice = localStorage.getItem('checkoutPrice');
    
    const summaryDiv = document.getElementById('order-summary');
    const btnPrice = document.getElementById('total-price');

    if (itemName && itemPrice) {
        summaryDiv.innerHTML = `
            <div style="display: flex; justify-content: space-between; font-size: 1.2rem;">
                <span>${itemName}</span>
                <span style="color: #e50914; font-weight: bold;">₹${itemPrice}</span>
            </div>
            <hr style="border-color: #333; margin: 20px 0;">
            <div style="display: flex; justify-content: space-between; font-size: 1.5rem; font-weight: bold;">
                <span>Total Due</span>
                <span>₹${itemPrice}</span>
            </div>
        `;
        btnPrice.innerText = `₹${itemPrice}`;
    } else {
        summaryDiv.innerHTML = '<p style="color: red;">No item selected. Please go back to the shop or memberships.</p>';
        btnPrice.innerText = '';
    }
}

// Function to handle the final checkout submission
function processPayment(event) {
    event.preventDefault();
    const itemName = localStorage.getItem('checkoutItem');
    
    if(!itemName) {
        alert("Your cart is empty!");
        return;
    }

    alert(`Payment Successful! Your order for ${itemName} is confirmed. Welcome to Veltrix.`);
    localStorage.clear();
    window.location.href = 'index.html';
}