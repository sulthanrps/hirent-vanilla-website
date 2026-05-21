document.addEventListener("DOMContentLoaded", () => {

// --- 1. ONE-WAY SYNC LOGIC ---
    const colorButtons = document.querySelectorAll('.btn-color');
    const mainImage = document.querySelector('.main-image img'); 
    const thumbnails = document.querySelectorAll('.thumbnail-gallery img');

    function swapMainImage(newSrc) {
        mainImage.style.opacity = 0;
        setTimeout(() => {
            mainImage.src = newSrc;
            mainImage.style.opacity = 1;
        }, 150);
    }

    colorButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            colorButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            thumbnails.forEach(thumb => thumb.classList.remove('active'));
            if (thumbnails[index]) {
                thumbnails[index].classList.add('active');
                
                swapMainImage(thumbnails[index].getAttribute('src'));
            }
        });
    });

    thumbnails.forEach((thumb) => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            swapMainImage(thumb.getAttribute('src'));
        });
    });

    colorButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            updateVariant(index);
        });
    });

    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            updateVariant(index);
        });
    });

    // --- 2. QUANTITY BUTTON LOGIC ---
    const qtInput = document.querySelector('.qt-input');
    const minusBtn = document.querySelectorAll('.qt-btn')[0]; 
    const plusBtn = document.querySelectorAll('.qt-btn')[1];  

    qtInput.addEventListener('change', function() {
        let safeValue = parseInt(this.value, 10); 

        if (isNaN(safeValue) || safeValue < 1) {
            this.value = 1;
        } else {
            this.value = safeValue; 
        }
    });

    minusBtn.addEventListener('click', () => {
        let currentValue = parseInt(qtInput.value, 10) || 1; 
        if (currentValue > 1) {
            qtInput.value = currentValue - 1;
        }
    });

    plusBtn.addEventListener('click', () => {
        let currentValue = parseInt(qtInput.value, 10) || 1;
        qtInput.value = currentValue + 1;
    });

    // --- 3. ADD TO CART & POP-UP LOGIC ---
    const addToCartBtn = document.querySelector('.btn-add-cart');
    const cartToast = document.getElementById('cart-toast');
    const toastMessage = document.querySelector('.toast-message');

    addToCartBtn.addEventListener('click', () => {
        const qty = qtInput.value;
        const activeColorBtn = document.querySelector('.btn-color.active');
        
        const selectedColor = activeColorBtn ? activeColorBtn.innerText : "Item";

        toastMessage.innerText = `✓ ${qty}x Naturehike Cloud Up 2 (${selectedColor}) added to cart!`;

        cartToast.classList.add('show');

        setTimeout(() => {
            cartToast.classList.remove('show');
        }, 3500);
    });

});