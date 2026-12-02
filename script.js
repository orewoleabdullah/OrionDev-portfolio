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

        const greetingIcons = {
            wave: '<svg class="ui-icon ui-icon-btn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>',
            rocket: '<svg class="ui-icon ui-icon-btn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>',
            laptop: '<svg class="ui-icon ui-icon-btn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>',
            sparkles: '<svg class="ui-icon ui-icon-btn" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>'
        };

        const greetings = [
            () => ({ text: `${getGreeting()}! Thanks for stopping by OrionDev. Welcome!`, icon: greetingIcons.wave }),
            () => ({ text: "Glad you're here! Feel free to explore my projects and journey.", icon: greetingIcons.rocket }),
            () => ({ text: "Hi there! I'm Abdullah — excited to connect and collaborate.", icon: greetingIcons.laptop }),
            () => ({ text: "Welcome to my digital space! Always building, always learning.", icon: greetingIcons.sparkles })
        ];

        let greetingIndex = 0;

        helloButton.addEventListener('click', () => {
            helloMessage.classList.remove('fade-in');
            // Trigger reflow to restart animation
            void helloMessage.offsetWidth;
            const { text, icon } = greetings[greetingIndex]();
            const textSpan = document.createElement('span');
            textSpan.textContent = text;
            helloMessage.replaceChildren();
            helloMessage.insertAdjacentHTML('beforeend', icon);
            helloMessage.appendChild(textSpan);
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