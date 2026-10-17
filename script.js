/* OrionDev — Portfolio Interactivity & Enhancements */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Dynamic Greeting Button on Home Page
    const helloButton = document.querySelector('#helloButton');
    const helloMessage = document.querySelector('#helloMessage');

    if (helloButton && helloMessage) {
        const getGreeting = () => {
            const hour = new Date().getHours();
            if (hour < 12) return 'Good morning';
            if (hour < 18) return 'Good afternoon';
            return 'Good evening';
        };

        const greetings = [
            () => `${getGreeting()}! Thanks for stopping by OrionDev. Welcome! 👋`,
            () => "Glad you're here! Feel free to explore my projects and journey. 🚀",
            () => "Hi there! I'm Abdullah — excited to connect and collaborate. 💻",
            () => "Welcome to my digital space! Always building, always learning. ✨"
        ];

        let greetingIndex = 0;

        helloButton.addEventListener('click', () => {
            helloMessage.classList.remove('fade-in');
            // Trigger reflow to restart animation
            void helloMessage.offsetWidth;
            helloMessage.textContent = greetings[greetingIndex]();
            helloMessage.classList.add('fade-in');

            greetingIndex = (greetingIndex + 1) % greetings.length;
        });
    }

    // 2. Random Tech Quote Generator
    const quoteButton = document.querySelector('#quoteButton');
    const quoteText = document.querySelector('#randomQuote');
    const quoteAuthor = document.querySelector('#quoteAuthor');

    if (quoteButton && quoteText) {
        const quotes = [
            { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
            { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds" },
            { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson" },
            { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
            { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
            { text: "The most damaging phrase in the language is: 'It's always been done this way.'", author: "Grace Hopper" },
            { text: "Simplicity is prerequisite for reliability.", author: "Edsger W. Dijkstra" },
            { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" }
        ];

        let lastIndex = -1;

        quoteButton.addEventListener('click', () => {
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * quotes.length);
            } while (nextIndex === lastIndex && quotes.length > 1);

            lastIndex = nextIndex;
            const chosen = quotes[nextIndex];

            // Smooth fade transition
            const quoteContainer = quoteText.parentElement;
            quoteContainer.classList.add('quote-updating');

            setTimeout(() => {
                quoteText.textContent = `"${chosen.text}"`;
                if (quoteAuthor) {
                    quoteAuthor.textContent = `— ${chosen.author}`;
                }
                quoteContainer.classList.remove('quote-updating');
            }, 150);
        });
    }

    // 3. Contact Form Feedback, Character Counter & Validation
    const form = document.querySelector('#contactForm');
    const formMessage = document.querySelector('#formMessage');
    const messageInput = document.querySelector('#message');
    const charCounter = document.querySelector('#charCounter');

    if (messageInput && charCounter) {
        messageInput.addEventListener('input', () => {
            const count = messageInput.value.length;
            if (count < 10) {
                charCounter.textContent = `${count} / 10 minimum characters`;
                charCounter.style.color = '#e11d48';
            } else {
                charCounter.textContent = `${count} characters`;
                charCounter.style.color = 'var(--text-muted)';
            }
        });
    }

    if (form && formMessage) {
        form.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();

            if (form.checkValidity()) {
                const nameInput = form.querySelector('#name');
                const senderName = nameInput && nameInput.value.trim() ? nameInput.value.trim() : 'there';

                formMessage.className = 'form-message form-message-success fade-in';
                formMessage.innerHTML = `
                    <div class="message-content">
                        <strong>Thank you, ${escapeHtml(senderName)}!</strong>
                        <span>Your message has been received by this demo interface. Since this is currently a static frontend, messages aren't connected to a live email server yet.</span>
                    </div>
                `;
                form.reset();
                form.classList.remove('was-validated');
                if (charCounter) {
                    charCounter.textContent = '0 / 10 minimum characters';
                    charCounter.style.color = 'var(--text-muted)';
                }
            } else {
                formMessage.className = 'form-message form-message-error fade-in';
                formMessage.innerHTML = `
                    <div class="message-content">
                        <strong>Please check the form:</strong>
                        <span>Ensure your name, a valid email address, and a message (at least 10 characters) are filled out.</span>
                    </div>
                `;
                form.classList.add('was-validated');

                // Focus first invalid input for accessibility
                const firstInvalid = form.querySelector(':invalid');
                if (firstInvalid) {
                    firstInvalid.focus();
                }
            }
        });

        // Clear error message when user starts re-typing
        form.addEventListener('input', () => {
            if (formMessage.classList.contains('form-message-error')) {
                formMessage.textContent = '';
                formMessage.className = 'form-message';
            }
        });
    }

    // 4. Mobile Navigation Auto-Collapse on Link Click
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navCollapse = document.querySelector('.navbar-collapse');
    if (navCollapse && typeof bootstrap !== 'undefined') {
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                if (navCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
                    bsCollapse.hide();
                }
            });
        });
    }

    // 5. Dynamic Copyright Year
    const yearElements = document.querySelectorAll('.dynamic-year');
    const currentYear = new Date().getFullYear();
    yearElements.forEach((el) => {
        el.textContent = currentYear;
    });

    // Helper: basic HTML sanitizer to prevent injection into messages
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
});