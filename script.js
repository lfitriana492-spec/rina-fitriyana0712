// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
            updateActiveNav(targetId);
        }
    });
});

// Update active navigation link
function updateActiveNav(targetId) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    const activeLink = document.querySelector(`a[href="${targetId}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// Update active nav on scroll
window.addEventListener('scroll', () => {
    let current = 'beranda';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    updateActiveNav(`#${current}`);
});

// Highlight nav item on page load based on scroll position
window.addEventListener('load', () => {
    const currentHash = window.location.hash;
    if (currentHash) {
        updateActiveNav(currentHash);
    } else {
        updateActiveNav('#beranda');
    }
});

// Form submission
const form = document.getElementById('formPendaftaran');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect form data
        const formData = {
            nama: document.getElementById('nama').value,
            tempatLahir: document.getElementById('tempatLahir').value,
            tanggalLahir: document.getElementById('tanggalLahir').value,
            jenisKelamin: document.getElementById('jenisKelamin').value,
            agama: document.getElementById('agama').value,
            alamat: document.getElementById('alamat').value,
            kelurahan: document.getElementById('kelurahan').value,
            kecamatan: document.getElementById('kecamatan').value,
            kabupaten: document.getElementById('kabupaten').value,
            provinsi: document.getElementById('provinsi').value,
            noTelepon: document.getElementById('noTelepon').value,
            email: document.getElementById('email').value,
            sekolahAsal: document.getElementById('sekolahAsal').value,
            namaOrangTua: document.getElementById('namaOrangTua').value,
            pekerjaanOrangTua: document.getElementById('pekerjaanOrangTua').value,
        };
        
        // Validate form
        if (!validateForm(formData)) {
            alert('Mohon isi semua kolom yang wajib diisi dengan benar');
            return;
        }
        
        // Save to localStorage (for demo purposes)
        const registrations = JSON.parse(localStorage.getItem('registrations')) || [];
        registrations.push({
            ...formData,
            tanggalPendaftaran: new Date().toLocaleString('id-ID')
        });
        localStorage.setItem('registrations', JSON.stringify(registrations));
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
    });
}

// Validate form data
function validateForm(data) {
    // Check if all fields are filled
    for (let key in data) {
        if (!data[key] || data[key].trim() === '') {
            return false;
        }
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return false;
    }
    
    // Validate phone number (at least 10 digits)
    const phoneRegex = /^[0-9]{10,}$/;
    if (!phoneRegex.test(data.noTelepon.replace(/[^0-9]/g, ''))) {
        return false;
    }
    
    return true;
}

// Show success message
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.innerHTML = `
        <div class="success-content">
            <div class="success-icon">✓</div>
            <h3>Pendaftaran Berhasil!</h3>
            <p>Terima kasih telah mendaftar. Tim kami akan segera menghubungi Anda.</p>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">Tutup</button>
        </div>
    `;
    
    // Add CSS for success message
    if (!document.getElementById('success-style')) {
        const style = document.createElement('style');
        style.id = 'success-style';
        style.innerHTML = `
            .success-message {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
            
            .success-content {
                background: white;
                padding: 2rem;
                border-radius: 8px;
                text-align: center;
                max-width: 400px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            }
            
            .success-icon {
                font-size: 3rem;
                color: #45a29e;
                margin-bottom: 1rem;
            }
            
            .success-content h3 {
                color: #2c5f7f;
                margin-bottom: 0.5rem;
            }
            
            .success-content p {
                color: #666;
                margin-bottom: 1.5rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(message);
    
    // Auto close after 5 seconds
    setTimeout(() => {
        if (message.parentElement) {
            message.remove();
        }
    }, 5000);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('Website Penerimaan Peserta Didik Baru MTS Raudlatul Huda siap!');
});
