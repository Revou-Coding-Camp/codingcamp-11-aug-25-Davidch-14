 
        // Navigation between pages
        function showPage(pageId) {
            // Hide all pages
            const pages = document.querySelectorAll('.page-section');
            pages.forEach(page => page.classList.remove('active'));
            
            // Show selected page
            document.getElementById(pageId).classList.add('active');
            
            // Update active navigation
            const navLinks = document.querySelectorAll('.nav-menu a');
            navLinks.forEach(link => link.classList.remove('active'));
            event.target.classList.add('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Scroll to section within home page
        function scrollToSection(sectionId) {
            // Make sure we're on home page
            showPage('home');
            
            // Wait a bit for page transition, then scroll
            setTimeout(() => {
                const section = document.getElementById(sectionId);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        }

        // Welcome message with user name
        function setUserName() {
            const userName = prompt("Masukkan nama Anda:") || "Hadi";
            document.getElementById('userName').textContent = userName;
        }

        // Contact form validation and submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form elements
            const name = document.getElementById('name');
            const company = document.getElementById('company');
            const position = document.getElementById('position');
            const message = document.getElementById('message');
            
            // Reset errors
            const errors = document.querySelectorAll('.error');
            errors.forEach(error => error.style.display = 'none');
            
            let isValid = true;
            
            // Validate name
            if (!name.value.trim()) {
                document.getElementById('nameError').style.display = 'block';
                isValid = false;
            }
            
            // Validate company
            if (!company.value.trim()) {
                document.getElementById('companyError').style.display = 'block';
                isValid = false;
            }
            
            // Validate position
            if (!position.value) {
                document.getElementById('positionError').style.display = 'block';
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                document.getElementById('messageError').style.display = 'block';
                isValid = false;
            }
            
            // If form is valid, display results
            if (isValid) {
                const formResults = document.getElementById('formResults');
                const resultContent = document.getElementById('resultContent');
                
                resultContent.innerHTML = `
                    <div class="result-item"><strong>Nama:</strong> ${name.value}</div>
                    <div class="result-item"><strong>Perusahaan:</strong> ${company.value}</div>
                    <div class="result-item"><strong>Posisi:</strong> ${position.value}</div>
                    <div class="result-item"><strong>Pesan:</strong> ${message.value}</div>
                `;
                
                formResults.classList.add('show');
                
                // Show success message
                alert('Formulir berhasil dikirim! Terima kasih atas pesan Anda.');
                
                // Reset form
                this.reset();
                
                // Hide results after 5 seconds
                setTimeout(() => {
                    formResults.classList.remove('show');
                }, 5000);
            }
        });

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            // Set initial user name
            setUserName();
            
            // Add smooth scrolling to all internal links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });

        // Add interactive effects
        document.addEventListener('DOMContentLoaded', function() {
            // Animate elements on scroll
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            });

            // Observe all cards and sections
            const animatedElements = document.querySelectorAll('.headquarter-item, .profile-card, .contact-form, .contact-info');
            animatedElements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });
        });
