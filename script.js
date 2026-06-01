 // Sticky navbar on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('shadow');
            } else {
                navbar.classList.remove('shadow');
            }
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
        
        // Active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').substring(1) === current) {
                    link.classList.add('active');
                }
            });
        });
        
        // Scroll to top button
        const scrollTopBtn = document.querySelector('.scroll-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('show');
            } else {
                scrollTopBtn.classList.remove('show');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Live chat functionality
        const chatToggle = document.querySelector('.chat-toggle');
        const chatBox = document.querySelector('.chat-box');
        const closeChat = document.querySelector('.close-chat');
        
        chatToggle.addEventListener('click', () => {
            chatBox.classList.toggle('open');
        });
        
        closeChat.addEventListener('click', () => {
            chatBox.classList.remove('open');
        });
        
        // Send message in chat
        const chatInput = document.querySelector('.chat-footer input');
        const chatSendBtn = document.querySelector('.chat-footer button');
        const chatBody = document.querySelector('.chat-body');
        
        chatSendBtn.addEventListener('click', sendMessage);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
        
        function sendMessage() {
            const message = chatInput.value.trim();
            if (message) {
                const messageElement = document.createElement('div');
                messageElement.classList.add('message', 'sent');
                messageElement.textContent = message;
                chatBody.appendChild(messageElement);
                chatInput.value = '';
                chatBody.scrollTop = chatBody.scrollHeight;
                
                // Simulate reply after delay
                setTimeout(() => {
                    const replyElement = document.createElement('div');
                    replyElement.classList.add('message', 'received');
                    replyElement.textContent = "Thank you for your message. Our support team will get back to you shortly.";
                    chatBody.appendChild(replyElement);
                    chatBody.scrollTop = chatBody.scrollHeight;
                }, 1000);
            }
        }
        
        // Close notification bar
        const closeBtn = document.querySelector('.notification-bar .close-btn');
        closeBtn.addEventListener('click', () => {
            document.querySelector('.notification-bar').style.display = 'none';
            document.querySelector('.navbar').style.top = '0';
            document.body.style.paddingTop = '0';
        });
        
        // Newsletter form submission
        const newsletterForm = document.querySelector('.newsletter-form');
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input').value;
            if (email) {
                alert(`Thank you for subscribing with ${email}! You'll receive our latest updates soon.`);
                newsletterForm.reset();
            }
        });

    
        window.addEventListener("load", function () {
        const loader = document.getElementById("page-loader");

        // Force loader to disappear after 4 seconds
        setTimeout(() => {
            loader.classList.add("hide");
        }, 4000);
        });

        const loader = document.getElementById("page-loader");
        const progressFill = document.getElementById("progressFill");
        const progressText = document.getElementById("progressText");

        /* =========================
        MATRIX EFFECT
        ========================= */
        const canvas = document.getElementById("matrixCanvas");
        const ctx = canvas.getContext("2d");

        canvas.height = window.innerHeight;
        canvas.width = window.innerWidth;

        const letters = "01RTECHSECURITYNETWORKAIHACK";
        const lettersArr = letters.split("");

        const fontSize = 14;
        const columns = canvas.width / fontSize;

        const drops = [];

        for (let x = 0; x < columns; x++) {
            drops[x] = 1;
        }

        function drawMatrix() {
            ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#00ffcc";
            ctx.font = fontSize + "px monospace";

            for (let i = 0; i < drops.length; i++) {
                const text = lettersArr[Math.floor(Math.random() * lettersArr.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);

                if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }

        setInterval(drawMatrix, 35);

        /* =========================
        REAL PROGRESS SYSTEM
        ========================= */

        let images = document.images;
        let total = images.length;
        let loaded = 0;

        function updateProgress() {
            let percent = total === 0 ? 100 : Math.floor((loaded / total) * 100);

            // cap smooth flow
            if (percent > 95) percent = 95;

            progressFill.style.width = percent + "%";
            progressText.innerText = percent + "%";
        }

        // track images
        for (let i = 0; i < images.length; i++) {
            if (images[i].complete) {
                loaded++;
                updateProgress();
            } else {
                images[i].addEventListener("load", () => {
                    loaded++;
                    updateProgress();
                });

                images[i].addEventListener("error", () => {
                    loaded++;
                    updateProgress();
                });
            }
        }

        /* fallback to complete */
        window.addEventListener("load", () => {
            let p = 0;

            let interval = setInterval(() => {
                p += 5;

                if (p >= 100) {
                    p = 100;
                    clearInterval(interval);

                    setTimeout(() => {
                        loader.style.opacity = "0";
                        loader.style.transition = "0.8s";

                        setTimeout(() => {
                            loader.style.display = "none";
                        }, 800);

                    }, 300);
                }

                progressFill.style.width = p + "%";
                progressText.innerText = p + "%";

            }, 80);
        });
