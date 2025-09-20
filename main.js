
        // Auto-suggest for email input
        const loginEmailInput = document.getElementById('loginEmail');
        const emailSuggestDiv = document.getElementById('emailSuggest');
        loginEmailInput.addEventListener('input', function () {
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            const val = loginEmailInput.value.trim().toLowerCase();
            if (!val) {
                emailSuggestDiv.innerHTML = '';
                return;
            }
            const matches = users.filter(u => u.email.startsWith(val)).map(u => u.email);
            if (matches.length > 0) {
                emailSuggestDiv.innerHTML = '<ul style="position:absolute; left:0; top:100%; background:#fff; color:#222; border:1px solid #00e0ff; border-radius:6px; margin:0; padding:0; list-style:none; z-index:1000; width:100%;">' + matches.map(email => `<li style='padding:6px 12px; cursor:pointer;'>${email}</li>`).join('') + '</ul>';
                Array.from(emailSuggestDiv.querySelectorAll('li')).forEach(li => {
                    li.addEventListener('mousedown', function (e) {
                        loginEmailInput.value = li.textContent;
                        emailSuggestDiv.innerHTML = '';
                    });
                });
            } else {
                emailSuggestDiv.innerHTML = '';
            }
        });
        loginEmailInput.addEventListener('blur', function () {
            setTimeout(() => { emailSuggestDiv.innerHTML = ''; }, 150);
        });
        // Show scroll-to-bottom button in registration modal if needed
        const registerForm = document.getElementById('registerForm');
        const scrollBtn = document.getElementById('scrollRegisterBottom');
        registerForm.addEventListener('scroll', function () {
            if (registerForm.scrollTop < registerForm.scrollHeight - registerForm.clientHeight - 40) {
                scrollBtn.style.display = 'block';
            } else {
                scrollBtn.style.display = 'none';
            }
        });
        scrollBtn.addEventListener('click', function () {
            registerForm.scrollTo({ top: registerForm.scrollHeight, behavior: 'smooth' });
        });
        // ---------- Custom Alert for Registration OTP ----------
        function showRegisterOtpAlert(msg) {
            const alertBox = document.getElementById('registerOtpAlert');
            alertBox.textContent = msg;
            alertBox.style.display = 'block';
            if (msg && msg.toLowerCase().includes('otp')) {
                setTimeout(() => { alertBox.style.display = 'none'; }, 20000);
            } else {
                setTimeout(() => { alertBox.style.display = 'none'; }, 3000);
            }
        }
        // ---------- Custom Alert for Forgot Password ----------
        function showForgotAlert(msg) {
            const alertBox = document.getElementById('forgotAlert');
            alertBox.textContent = msg;
            alertBox.style.display = 'block';
            // If message contains OTP, show for 20s, else 3s
            if (msg && msg.toLowerCase().includes('otp')) {
                setTimeout(() => { alertBox.style.display = 'none'; }, 20000);
            } else {
                setTimeout(() => { alertBox.style.display = 'none'; }, 3000);
            }
        }
        // ---------- Registration Modal Theme Toggle ----------
        const registerThemeToggle = document.getElementById('registerThemeToggle');
        const registerFormEl = document.getElementById('registerForm');
        let registerTheme = 'light';
        registerThemeToggle.addEventListener('click', () => {
            registerTheme = registerTheme === 'light' ? 'dark' : 'light';
            if (registerTheme === 'dark') {
                registerFormEl.style.background = 'linear-gradient(135deg,#222 60%,#001f1f 100%)';
                registerFormEl.style.color = '#fff';
                registerThemeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
            } else {
                registerFormEl.style.background = 'linear-gradient(135deg,#fff 60%,#e6f7ff 100%)';
                registerFormEl.style.color = '#222';
                registerThemeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
            }
        });

        // ---------- Registration Password Toggle ----------
        const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
        const regPasswordInput = document.getElementById('regPassword');
        toggleRegisterPassword.addEventListener('click', () => {
            const type = regPasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            regPasswordInput.setAttribute('type', type);
            toggleRegisterPassword.innerHTML = type === 'password'
                ? '<i class="fa-regular fa-eye"></i>'
                : '<i class="fa-regular fa-eye-slash"></i>';
        });
        // ---------- Enroll Now Modal Logic ----------
        const enrollModal = document.getElementById('enrollModal');
        const enrollForm = document.getElementById('enrollForm');
        const enrollEmail = document.getElementById('enrollEmail');
        const enrollPassword = document.getElementById('enrollPassword');
        document.querySelectorAll('.enroll-btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                enrollModal.style.display = 'flex';
                enrollEmail.value = '';
                enrollPassword.value = '';
            });
        });
        document.getElementById('closeEnroll').addEventListener('click', () => {
            enrollModal.style.display = 'none';
        });
        enrollForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = enrollEmail.value.trim().toLowerCase();
            const pwd = enrollPassword.value;
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.pwd === pwd);
            if (!user) {
                showToast('Invalid email or password');
                return;
            }
            localStorage.setItem('loggedInUser', email);
            enrollModal.style.display = 'none';
            window.location.href = 'course-portal.html';
        });
        // ---------- Enroll Now Logic ----------
        document.querySelectorAll('.enroll-btn').forEach(btn => {
            btn.addEventListener('click', function (e) {
                e.preventDefault();
                const loggedInUser = localStorage.getItem('loggedInUser');
                if (!loggedInUser) {
                    showToast('Please login to enroll.');
                    document.querySelector('.login-box').scrollIntoView({ behavior: 'smooth' });
                    return;
                }
                window.location.href = 'course-portal.html';
            });
        });
        // ---------- Forgot Password Demo Flow ----------
        const forgotModal = document.getElementById('forgotModal');
        const forgotForm = document.getElementById('forgotForm');
        const forgotStepEmail = document.getElementById('forgotStepEmail');
        const forgotStepOtp = document.getElementById('forgotStepOtp');
        const forgotStepReset = document.getElementById('forgotStepReset');
        const forgotEmail = document.getElementById('forgotEmail');
        const getOtpBtn = document.getElementById('getOtpBtn');
        const otpInput = document.getElementById('otpInput');
        const verifyOtpBtn = document.getElementById('verifyOtpBtn');
        const newPassword = document.getElementById('newPassword');
        const confirmPassword = document.getElementById('confirmPassword');
        const changePasswordBtn = document.getElementById('changePasswordBtn');
        let generatedOtp = null;
        let resetEmail = null;

        document.getElementById('forgotPasswordLink').addEventListener('click', (e) => {
            e.preventDefault();
            forgotModal.style.display = 'flex';
            forgotStepEmail.style.display = 'block';
            forgotStepOtp.style.display = 'none';
            forgotStepReset.style.display = 'none';
            forgotEmail.value = '';
            otpInput.value = '';
            newPassword.value = '';
            confirmPassword.value = '';
        });

        document.getElementById('closeForgot').addEventListener('click', () => {
            forgotModal.style.display = 'none';
        });

        getOtpBtn.addEventListener('click', () => {
            const email = forgotEmail.value.trim().toLowerCase();
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email);
            if (!user) {
                showForgotAlert('Email not registered');
                return;
            }
            // Generate OTP (demo: show in alert box)
            generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
            resetEmail = email;
            let otpTimer = 20;
            showForgotAlert('Your OTP is: ' + generatedOtp + ' (valid for 20 seconds)');
            forgotStepEmail.style.display = 'none';
            forgotStepOtp.style.display = 'block';
            // Add countdown display
            let otpLabel = forgotStepOtp.querySelector('label[for="otpInput"]');
            let timerSpan = document.createElement('span');
            timerSpan.id = 'otpTimerSpan';
            timerSpan.style = 'margin-left:12px; color:#d32f2f; font-weight:bold;';
            timerSpan.textContent = '(' + otpTimer + 's)';
            otpLabel.appendChild(timerSpan);
            let otpInterval = setInterval(() => {
                otpTimer--;
                timerSpan.textContent = '(' + otpTimer + 's)';
                if (otpTimer <= 0) {
                    clearInterval(otpInterval);
                    forgotStepOtp.style.display = 'none';
                    showForgotAlert('OTP expired. Please request a new OTP.');
                }
            }, 1000);
        });

        verifyOtpBtn.addEventListener('click', () => {
            if (otpInput.value.trim() === generatedOtp) {
                showForgotAlert('OTP verified');
                forgotStepOtp.style.display = 'none';
                forgotStepReset.style.display = 'block';
            } else {
                showForgotAlert('Invalid OTP');
            }
        });

        changePasswordBtn.addEventListener('click', () => {
            const pwd1 = newPassword.value;
            const pwd2 = confirmPassword.value;
            if (!pwd1 || !pwd2) {
                showForgotAlert('Please fill both password fields');
                return;
            }
            if (pwd1 !== pwd2) {
                showForgotAlert('Passwords do not match');
                return;
            }
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            let idx = users.findIndex(u => u.email === resetEmail);
            if (idx === -1) {
                showForgotAlert('User not found');
                return;
            }
            users[idx].pwd = pwd1;
            localStorage.setItem('users', JSON.stringify(users));
            showForgotAlert('Password changed successfully!');
            setTimeout(() => { forgotModal.style.display = 'none'; }, 1200);
        });
        // ---------- Google Sign-In ----------
        // Load Google Identity Services
        const googleScript = document.createElement('script');
        googleScript.src = "https://accounts.google.com/gsi/client";
        googleScript.async = true;
        googleScript.defer = true;
        document.head.appendChild(googleScript);

        // Google Sign-In callback
        window.handleGoogleSignIn = function (response) {
            // Decode JWT to get user info
            const id_token = response.credential;
            // For demo: decode JWT (not secure for production)
            function parseJwt(token) {
                var base64Url = token.split('.')[1];
                var base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
                var jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
                    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
                }).join(''));
                return JSON.parse(jsonPayload);
            }
            const user = parseJwt(id_token);
            localStorage.setItem('loggedInUser', user.email);
            showToast('Logged in with Google: ' + user.name);
            // Optionally, update UI for logged-in user
        }

        // ---------- Theme Toggle ----------
        const themeToggle = document.getElementById('themeToggle');
        const themeToggleMobile = document.getElementById('themeToggleMobile');

        function setTheme(mode) {
            if (mode === 'light') {
                document.body.classList.add('light-mode');
            } else {
                document.body.classList.remove('light-mode');
            }
            localStorage.setItem('theme', mode);
            // Update icons
            const icon = mode === 'light' ? 'fa-sun' : 'fa-moon';
            const icon2 = icon;
            themeToggle.innerHTML = `<i class="fa-solid ${icon}"></i>`;
            themeToggleMobile.innerHTML = `<i class=\"fa-solid ${icon2}\"></i>`;
        }

        const savedTheme = localStorage.getItem('theme') || 'dark';
        setTheme(savedTheme);

        themeToggle.addEventListener('click', () => {
            const mode = document.body.classList.contains('light-mode') ? 'dark' : 'light';
            setTheme(mode);
            showToast(`Switched to ${mode} mode`);
        });

        themeToggleMobile.addEventListener('click', () => {
            const mode = document.body.classList.contains('light-mode') ? 'dark' : 'light';
            setTheme(mode);
            showToast(`Switched to ${mode} mode`);
        });

        // ---------- Mobile Menu ----------
        const mobileMenu = document.getElementById('mobileMenu');
        const openMenuBtn = document.getElementById('openMenu');
        const closeMenuBtn = document.getElementById('closeMenu');

        openMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            mobileMenu.setAttribute('aria-hidden', 'false');
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        });

        document.querySelectorAll('.mm-link').forEach(a => a.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileMenu.setAttribute('aria-hidden', 'true');
        }));

        // ---------- Password Toggle ----------
        const togglePassword = document.getElementById('togglePassword');
        const loginPassword = document.getElementById('loginPassword');

        togglePassword.addEventListener('click', () => {
            const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            loginPassword.setAttribute('type', type);
            togglePassword.innerHTML = type === 'password'
                ? '<i class="fa-regular fa-eye"></i>'
                : '<i class="fa-regular fa-eye-slash"></i>';
        });

        // ---------- Toast Helper ----------
        const toast = document.getElementById('toast');
        let toastTimer = null;
        function showToast(msg) {
            toast.textContent = msg;
            toast.classList.add('show');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
        }

        // ---------- Forms (Demo handlers) ----------
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showToast('Enter a valid email');
                return;
            }
            showToast('Thanks! We\'ll get back to you soon.');
            e.target.reset();
        });

        // ---------- Registration Form ----------
        document.getElementById('registerForm').addEventListener('submit', (e) => {
            e.preventDefault();
            // Get all registration fields
            const profilePicInput = document.getElementById('regProfilePic');
            const name = document.getElementById('regName').value.trim();
            const phone = document.getElementById('regPhone').value.trim();
            const dob = document.getElementById('regDob').value;
            const gender = document.querySelector('input[name="regGender"]:checked')?.value;
            const email = document.getElementById('regEmail').value.trim();
            const pwd = document.getElementById('regPassword').value;
            const confirmPwd = document.getElementById('regConfirmPassword').value;
            const linkedin = document.getElementById('regLinkedin').value.trim();
            const github = document.getElementById('regGithub').value.trim();
            const address = document.getElementById('regAddress').value.trim();
            // Validate required fields
            if (!name || !phone || !dob || !gender || !email || !pwd || !confirmPwd || !address) {
                showToast('Please fill all required fields');
                return;
            }
            if (!/^\d{10}$/.test(phone)) {
                showToast('Enter a valid 10-digit phone number');
                return;
            }
            if (pwd !== confirmPwd) {
                showToast('Passwords do not match');
                return;
            }
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email.toLowerCase() === email.toLowerCase())) {
                alert('This email is already registered. Please use another email...................');
                return;
            }
            // Prepare user data (profilePic as base64 if uploaded)
            let profilePic = '';
            if (profilePicInput.files && profilePicInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function (ev) {
                    profilePic = ev.target.result;
                    showRegisterOtpModal();
                };
                reader.readAsDataURL(profilePicInput.files[0]);
            } else {
                showRegisterOtpModal();
            }
            // Store user data temporarily for OTP confirmation
            window.pendingUser = { name, phone, dob, gender, email: email.toLowerCase(), pwd, linkedin, github, address, profilePic };
            document.getElementById('registerModal').style.display = 'none';
            e.target.reset();
            // Show OTP modal
            function showRegisterOtpModal() {
                window.registerOtp = Math.floor(100000 + Math.random() * 900000).toString();
                document.getElementById('registerOtpModal').style.display = 'flex';
                showRegisterOtpAlert('Your OTP is: ' + window.registerOtp + ' (valid for 20 seconds)');
            }
        });

        // Show/hide registration modal
        // Registration OTP modal logic
        document.getElementById('closeRegisterOtp').addEventListener('click', () => {
            document.getElementById('registerOtpModal').style.display = 'none';
        });
        document.getElementById('registerOtpForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const otpInput = document.getElementById('registerOtpInput').value.trim();
            if (otpInput !== window.registerOtp) {
                showRegisterOtpAlert('Invalid OTP');
                return;
            }
            // Save user to localStorage
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            users.push(window.pendingUser);
            localStorage.setItem('users', JSON.stringify(users));
            document.getElementById('registerOtpModal').style.display = 'none';
            window.location.href = 'register-success.html';
        });
        document.getElementById('openRegister').addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('registerModal').style.display = 'flex';
        });
        document.getElementById('closeRegister').addEventListener('click', () => {
            document.getElementById('registerModal').style.display = 'none';
        });

        // Login logic to check localStorage (single handler)
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim().toLowerCase();
            const pwd = document.getElementById('loginPassword').value;
            const rememberMe = document.getElementById('rememberMe').checked;
            let users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.pwd === pwd);
            if (!user) {
                showToast('Invalid email or password');
                return;
            }
            if (rememberMe) {
                localStorage.setItem('loggedInUser', email);
                sessionStorage.removeItem('loggedInUser');
            } else {
                sessionStorage.setItem('loggedInUser', email);
                localStorage.removeItem('loggedInUser');
            }
            showToast('Logged in successfully');
            alert('Sign in successful!');
            e.target.reset();
            // Show animated loading spinner before redirect
            let spinnerOverlay = document.createElement('div');
            spinnerOverlay.id = 'signInSpinnerOverlay';
            spinnerOverlay.style = 'position:fixed;top:0;left:0;width:100vw;height:100vh;background:rgba(0,0,0,0.7);display:flex;align-items:center;justify-content:center;z-index:99999;';
            spinnerOverlay.innerHTML = `
                <div style="display:flex;flex-direction:column;align-items:center;gap:18px;">
                    <div class="spinner-multi">
                        <div class="spinner-dot spinner-dot1"></div>
                        <div class="spinner-dot spinner-dot2"></div>
                        <div class="spinner-dot spinner-dot3"></div>
                        <div class="spinner-dot spinner-dot4"></div>
                    </div>
                    <span style="color:#fff;font-size:1.15rem;letter-spacing:1px;">Signing in...</span>
                </div>
            `;
            document.body.appendChild(spinnerOverlay);
            setTimeout(function () {
                window.location.href = 'course-portal.html';
            }, 1000);
        });

        // ---------- Back to top ----------
        const backToTop = document.getElementById('backToTop');
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) backToTop.classList.remove('hide');
            else backToTop.classList.add('hide');
        });

        // ---------- Year ----------
        document.getElementById('year').textContent = new Date().getFullYear();

        // ---------- Demo User Registration (for initial setup) ----------
        let users = JSON.parse(localStorage.getItem('users') || '[]');
        users.push({ email: 'your@gmail.com', pwd: 'yourpassword' });
        localStorage.setItem('users', JSON.stringify(users));
    