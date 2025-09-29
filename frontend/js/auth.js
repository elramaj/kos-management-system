document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const messageDiv = document.getElementById('message');

    // Cek jika user sudah login
    if (localStorage.getItem('user')) {
        window.location.href = 'dashboard.html';
        return;
    }

    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Show loading state
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Logging in...';
        submitBtn.disabled = true;

        try {
            console.log('Attempting login with:', username);
            
            const response = await ApiService.login(username, password);
            console.log('Login response:', response);
            
            if (response.success) {
                // Simpan user data ke localStorage
                localStorage.setItem('user', JSON.stringify(response.data));
                showMessage('Login successful! Redirecting...', 'success');
                
                // Redirect ke dashboard setelah 1 detik
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1000);
            }
        } catch (error) {
            console.error('Login error:', error);
            showMessage(error.message || 'Login failed. Please try again.', 'error');
        } finally {
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = `message ${type}`;
        messageDiv.style.display = 'block';
        
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }

    // Test API connection on page load
    async function testApiConnection() {
        try {
            const response = await fetch('http://localhost:3000/');
            if (response.ok) {
                console.log('✅ Backend API is reachable');
            } else {
                console.warn('⚠️ Backend API might be down');
            }
        } catch (error) {
            console.error('❌ Cannot reach backend API:', error);
            showMessage('Backend server is not running. Please start the server first.', 'error');
        }
    }

    testApiConnection();
});