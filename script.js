/* ═══════════════════════════════════════════════
   CLAMNEST – Selfcare & Relation Store
   JavaScript – Interactivity & Animations
   ═══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── DOM Elements ──
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const cartCount = document.getElementById('cartCount');
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const testimonialTrack = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('testimonialDots');
    const newsletterForm = document.getElementById('newsletterForm');

    let cartItems = 0;

    // ═══════════════════════════════════════════════
    // NAVBAR – Sticky Shadow on Scroll
    // ═══════════════════════════════════════════════
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ═══════════════════════════════════════════════
    // MOBILE MENU TOGGLE
    // ═══════════════════════════════════════════════
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        if (navLinks.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    // ═══════════════════════════════════════════════
    // ACTIVE NAV LINK ON SCROLL
    // ═══════════════════════════════════════════════
    const sections = document.querySelectorAll('section[id]');

    function updateActiveLink() {
        const scrollPos = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink);

    // ═══════════════════════════════════════════════
    // SCROLL REVEAL ANIMATION
    // ═══════════════════════════════════════════════
    const revealElements = document.querySelectorAll('.reveal');

    function revealOnScroll() {
        revealElements.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const delay = el.dataset.delay || 0;

            if (elementTop < windowHeight - 80) {
                setTimeout(() => {
                    el.classList.add('active');
                }, parseInt(delay));
            }
        });
    }

    window.addEventListener('scroll', revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // ═══════════════════════════════════════════════
    // ADD TO CART FUNCTIONALITY
    // ═══════════════════════════════════════════════
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            cartItems++;
            cartCount.textContent = cartItems;

            // Bump animation
            cartCount.classList.add('bump');
            setTimeout(() => cartCount.classList.remove('bump'), 400);

            // Show toast
            const productName = btn.dataset.product;
            showToast(`${productName} added to cart!`);

            // Button feedback
            const originalHTML = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-check"></i> Added!';
            btn.style.background = 'linear-gradient(135deg, #A8D5BA, #88c5a0)';
            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
            }, 1500);
        });
    });

    // ═══════════════════════════════════════════════
    // WISHLIST TOGGLE
    // ═══════════════════════════════════════════════
    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            if (btn.classList.contains('active')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                showToast('Added to wishlist! ❤️');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                showToast('Removed from wishlist');
            }
        });
    });

    // ═══════════════════════════════════════════════
    // TOAST NOTIFICATION
    // ═══════════════════════════════════════════════
    let toastTimeout;

    function showToast(message) {
        clearTimeout(toastTimeout);
        toastMessage.textContent = message;
        toast.classList.add('show');
        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    }

    // ═══════════════════════════════════════════════
    // TESTIMONIAL SLIDER
    // ═══════════════════════════════════════════════
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const totalSlides = testimonialCards.length;
    let currentSlide = 0;
    let autoSlideTimer;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
        currentSlide = index;
        testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

        // Update dots
        document.querySelectorAll('.testimonial-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });

        resetAutoSlide();
    }

    function nextSlide() {
        goToSlide((currentSlide + 1) % totalSlides);
    }

    function prevSlide() {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Auto-slide every 4 seconds
    function startAutoSlide() {
        autoSlideTimer = setInterval(nextSlide, 4000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideTimer);
        startAutoSlide();
    }

    startAutoSlide();

    // Pause on hover
    const sliderEl = document.querySelector('.testimonial-slider');
    sliderEl.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    sliderEl.addEventListener('mouseleave', startAutoSlide);

    // Touch swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    sliderEl.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    sliderEl.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }, { passive: true });

    // ═══════════════════════════════════════════════
    // NEWSLETTER FORM
    // ═══════════════════════════════════════════════
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        if (email) {
            showToast('Thank you for subscribing! 🎉');
            document.getElementById('newsletterEmail').value = '';
        }
    });

    // ═══════════════════════════════════════════════
    // SMOOTH SCROLL FOR ALL ANCHOR LINKS
    // ═══════════════════════════════════════════════
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ═══════════════════════════════════════════════
    // CHATBOT
    // ═══════════════════════════════════════════════
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotToggleIcon = document.getElementById('chatbotToggleIcon');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');

    let chatOpened = false;

    // Toggle chat window
    function toggleChat() {
        const isOpen = chatbotWindow.classList.toggle('open');
        chatbotToggle.classList.toggle('active', isOpen);

        if (isOpen) {
            chatbotToggleIcon.innerHTML = '<i class="fas fa-xmark"></i>';
            chatbotInput.focus();

            // Welcome message on first open
            if (!chatOpened) {
                chatOpened = true;
                setTimeout(() => {
                    addBotMessage("Hi there! 👋 Welcome to CLAMNEST. I'm here to help you find the perfect self-care or gift items. Ask me anything!");
                }, 400);
            }
        } else {
            chatbotToggleIcon.innerHTML = '<i class="fas fa-comments"></i>';
        }
    }

    chatbotToggle.addEventListener('click', toggleChat);
    chatbotClose.addEventListener('click', toggleChat);

    // Get current time string
    function getTimeStr() {
        const now = new Date();
        return now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    }

    // Add user message
    function addUserMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message user';
        msg.innerHTML = `${text}<span class="msg-time">${getTimeStr()}</span>`;
        chatbotMessages.appendChild(msg);
        scrollToBottom();
    }

    // Add bot message
    function addBotMessage(text) {
        const msg = document.createElement('div');
        msg.className = 'chat-message bot';
        msg.innerHTML = `${text}<span class="msg-time">${getTimeStr()}</span>`;
        chatbotMessages.appendChild(msg);
        scrollToBottom();
    }

    // Show typing indicator
    function showTyping() {
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.id = 'typingIndicator';
        typing.innerHTML = '<span></span><span></span><span></span>';
        chatbotMessages.appendChild(typing);
        scrollToBottom();
    }

    // Remove typing indicator
    function removeTyping() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    // Scroll messages to bottom
    function scrollToBottom() {
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    // Bot response logic
    function getBotResponse(input) {
        const msg = input.toLowerCase().trim();

        // Greetings
        if (/^(hi|hello|hey|hii+|hola|namaste)/i.test(msg)) {
            return "Hello! 😊 Welcome to CLAMNEST! How can I help you today? You can ask about our products, shipping, returns, or current offers.";
        }

        // Products
        if (/product|item|sell|offer|what do you (have|sell)|collection|catalog/i.test(msg)) {
            return "🛍️ We have a beautiful range of products:<br><br>• <b>Self-Care Kits</b> – Lavender candles, bath salts & more<br>• <b>Couple Hampers</b> – Matching mugs, love coupons & chocolates<br>• <b>Gratitude Journals</b> – Daily affirmation prompts<br>• <b>Serenity Candle Sets</b> – Vanilla, rose & sage scents<br>• <b>Surprise Gift Boxes</b> – Mystery self-care treats<br>• <b>Wellness Essential Kits</b> – Face rollers, oils & herbal tea<br><br>Scroll down to our <b>Featured Products</b> section to explore! 💜";
        }

        // Shipping
        if (/ship|deliver|shipping|dispatch|how long|when.*arrive|tracking/i.test(msg)) {
            return "🚚 <b>Shipping Details:</b><br><br>• Free shipping on orders above ₹999<br>• Standard delivery: 5-7 business days<br>• Express delivery: 2-3 business days (₹149 extra)<br>• We ship across India!<br>• Tracking details sent via email/SMS once dispatched.";
        }

        // Returns
        if (/return|refund|exchange|cancel|money back/i.test(msg)) {
            return "↩️ <b>Returns & Exchanges:</b><br><br>• 7-day easy return policy<br>• Items must be unused and in original packaging<br>• Refunds processed within 5-7 business days<br>• Exchange available for a different variant<br><br>Contact us at <b>hello@clamnest.com</b> for return requests!";
        }

        // Offers / Discounts
        if (/offer|discount|coupon|sale|deal|promo|code/i.test(msg)) {
            return "🎁 <b>Current Offers:</b><br><br>• 🌸 <b>15% OFF</b> on your first order – subscribe to our newsletter!<br>• 💜 <b>Buy 2, Get 10% OFF</b> on all gift boxes<br>• 💕 <b>Free gift wrapping</b> on orders above ₹1,500<br>• 🎉 Festival season specials coming soon!";
        }

        // Price / Cost
        if (/price|cost|how much|expensive|budget|cheap|affordable/i.test(msg)) {
            return "💰 Our products range from <b>₹699 to ₹2,199</b>:<br><br>• Gratitude Journal – ₹699<br>• Serenity Candle Set – ₹899<br>• Wellness Essential Kit – ₹1,299<br>• Lavender Bliss Kit – ₹1,499<br>• Surprise Gift Box – ₹1,799<br>• Together Forever Hamper – ₹2,199<br><br>Quality + love in every product! 💜";
        }

        // Gift / Gifting
        if (/gift|present|birthday|anniversary|surprise|valentine|special occasion/i.test(msg)) {
            return "🎀 Looking for the perfect gift? We've got you!<br><br>• <b>Surprise Gift Box</b> (₹1,799) – A mystery box of joy!<br>• <b>Together Forever Hamper</b> (₹2,199) – Perfect for couples<br>• <b>Lavender Bliss Kit</b> (₹1,499) – A calming treat<br><br>All gifts come with <b>premium wrapping</b>. You can also add a personalized note! 💝";
        }

        // Contact
        if (/contact|reach|email|phone|call|support|help me/i.test(msg)) {
            return "📞 You can reach us at:<br><br>• 📧 <b>hello@clamnest.com</b><br>• 📱 <b>+91 98765 43210</b><br>• 📍 Based in <b>New Delhi, India</b><br>• Follow us on Instagram & Facebook!<br><br>We typically respond within 24 hours 💌";
        }

        // Payment
        if (/pay|payment|upi|card|cod|cash on delivery|online pay/i.test(msg)) {
            return "💳 <b>Payment Methods:</b><br><br>• UPI (Google Pay, PhonePe, Paytm)<br>• Credit/Debit Cards<br>• Net Banking<br>• Cash on Delivery (COD)<br>• EMI options available on select orders<br><br>All payments are <b>100% secure</b> 🔒";
        }

        // Thank you
        if (/thank|thanks|thx|appreciated/i.test(msg)) {
            return "You're welcome! 😊💜 Happy to help. Feel free to reach out anytime. Have a lovely day!";
        }

        // Goodbye
        if (/bye|goodbye|see you|take care|cya/i.test(msg)) {
            return "Goodbye! 👋 Thank you for visiting CLAMNEST. Take care and remember – you deserve a little self-care! 💜🌸";
        }

        // Default fallback
        return "I appreciate your question! 😊 For specific queries, you can:<br><br>• Check our <b>FAQ section</b> below<br>• Email us at <b>hello@clamnest.com</b><br>• Call <b>+91 98765 43210</b><br><br>Or ask me about our products, shipping, returns, or offers! 💜";
    }

    // Handle sending a message
    function handleSend() {
        const text = chatbotInput.value.trim();
        if (!text) return;

        addUserMessage(text);
        chatbotInput.value = '';

        // Show typing, then respond
        showTyping();
        const delay = 600 + Math.random() * 800;
        setTimeout(() => {
            removeTyping();
            addBotMessage(getBotResponse(text));
        }, delay);
    }

    chatbotSend.addEventListener('click', handleSend);
    chatbotInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Suggestion chips
    suggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
            const question = chip.dataset.question;
            chatbotInput.value = question;
            handleSend();
        });
    });

});
