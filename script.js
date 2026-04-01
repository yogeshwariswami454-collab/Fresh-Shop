$(document).ready(function() {
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 50
            }, 1000);
        }
    });

    // Mobile menu toggle
    $('.mobile-menu-toggle').on('click', function() {
        $('.main-menu').toggleClass('active');
    });

    // Cart dropdown functionality
    $('.cart-icon').on('click', function(e) {
        e.preventDefault();
        $('.cart-dropdown').toggleClass('active');
    });

    // Close cart dropdown when clicking outside
    $(document).on('click', function(e) {
        if (!$(e.target).closest('.cart-icon, .cart-dropdown').length) {
            $('.cart-dropdown').removeClass('active');
        }
    });

    // Add to cart functionality
    $('.add-to-cart').on('click', function(e) {
        e.preventDefault();
        var productId = $(this).data('product-id');
        var productName = $(this).data('product-name');
        var productPrice = $(this).data('product-price');
        
        // Update cart count
        var cartCount = parseInt($('.cart-icon span').text());
        $('.cart-icon span').text(cartCount + 1);
        
        // Show success message
        showNotification(productName + ' added to cart!');
    });

    // Wishlist functionality
    $('.add-to-wishlist').on('click', function(e) {
        e.preventDefault();
        var productName = $(this).data('product-name');
        $(this).toggleClass('active');
        
        if ($(this).hasClass('active')) {
            showNotification(productName + ' added to wishlist!');
        } else {
            showNotification(productName + ' removed from wishlist!');
        }
    });

    // Newsletter subscription
    $('.newsletter-form').on('submit', function(e) {
        e.preventDefault();
        var email = $(this).find('input[type="email"]').val();
        
        if (validateEmail(email)) {
            showNotification('Thank you for subscribing!');
            $(this).find('input[type="email"]').val('');
        } else {
            showNotification('Please enter a valid email address!', 'error');
        }
    });

    // Contact form submission
    $('.contact-form').on('submit', function(e) {
        e.preventDefault();
        showNotification('Your message has been sent successfully!');
        $(this)[0].reset();
    });

    // Product image gallery
    $('.product-gallery img').on('click', function() {
        var mainImage = $('.main-product-image img');
        var newImageSrc = $(this).attr('src');
        mainImage.attr('src', newImageSrc);
        
        $('.product-gallery img').removeClass('active');
        $(this).addClass('active');
    });

    // Quantity selector
    $('.quantity-selector .btn').on('click', function() {
        var input = $('.quantity-selector input');
        var currentValue = parseInt(input.val());
        
        if ($(this).hasClass('plus')) {
            input.val(currentValue + 1);
        } else if ($(this).hasClass('minus') && currentValue > 1) {
            input.val(currentValue - 1);
        }
    });

    // Search functionality
    $('.search-form').on('submit', function(e) {
        e.preventDefault();
        var searchTerm = $(this).find('input[type="search"]').val();
        
        if (searchTerm.trim() !== '') {
            // In a real application, this would perform an actual search
            showNotification('Searching for: ' + searchTerm);
        }
    });

    // Scroll to top button
    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 200) {
            $('.scroll-to-top').fadeIn();
        } else {
            $('.scroll-to-top').fadeOut();
        }
    });

    $('.scroll-to-top').on('click', function() {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });

    // Lazy loading for images
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Initialize tooltips
    $('[data-toggle="tooltip"]').tooltip();

    // Initialize popovers
    $('[data-toggle="popover"]').popover();
});

// Utility functions
function validateEmail(email) {
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'success') {
    // Remove any existing notifications
    $('.notification').remove();
    
    var notification = $('<div class="notification notification-' + type + '">' + message + '</div>');
    $('body').append(notification);
    
    // Show notification
    setTimeout(function() {
        notification.addClass('show');
    }, 100);
    
    // Hide notification after 3 seconds
    setTimeout(function() {
        notification.removeClass('show');
        setTimeout(function() {
            notification.remove();
        }, 300);
    }, 3000);
}

// Loading state for buttons
function setButtonLoading(button, loading = true) {
    if (loading) {
        button.data('original-text', button.text());
        button.html('<i class="fas fa-spinner fa-spin"></i> Loading...');
        button.prop('disabled', true);
    } else {
        button.text(button.data('original-text'));
        button.prop('disabled', false);
    }
}

// Format price
function formatPrice(price) {
    return '$' + parseFloat(price).toFixed(2);
}

// Debounce function for search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize on page load
$(window).on('load', function() {
    // Hide loading spinner
    $('.loading-spinner').fadeOut();
    
    // Animate elements on scroll
    $('.animate-on-scroll').each(function() {
        var element = $(this);
        var elementTop = element.offset().top;
        var elementBottom = elementTop + element.outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        if (elementBottom > viewportTop && elementTop < viewportBottom) {
            element.addClass('animated');
        }
    });
});

// Animate on scroll
$(window).on('scroll', function() {
    $('.animate-on-scroll').each(function() {
        var element = $(this);
        var elementTop = element.offset().top;
        var elementBottom = elementTop + element.outerHeight();
        var viewportTop = $(window).scrollTop();
        var viewportBottom = viewportTop + $(window).height();
        
        if (elementBottom > viewportTop && elementTop < viewportBottom) {
            element.addClass('animated');
        }
    });
});
