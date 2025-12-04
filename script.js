document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const qnaItems = document.querySelectorAll('.qna-item');
    const animateElements = document.querySelectorAll('[class*="animate-"]');

    // ===================================
    // 1. Fungsionalitas Menu Mobile Toggle
    // ===================================
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Ganti ikon menu (Hamburger <-> X)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); 
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Tutup menu saat link diklik (untuk navigasi di mobile)
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 850) {
                    navLinks.classList.remove('active');
                    menuToggle.querySelector('i').classList.remove('fa-times');
                    menuToggle.querySelector('i').classList.add('fa-bars');
                }
            });
        });
    }

    // ===================================
    // 2. Fungsionalitas Q&A (Accordion)
    // ===================================
    qnaItems.forEach(item => {
        const question = item.querySelector('.question');
        question.addEventListener('click', () => {
            // Tutup semua item lain yang aktif
            qnaItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle item yang diklik
            item.classList.toggle('active');
        });
    });


    // ===================================
    // 3. Fungsionalitas Animasi On Scroll (Intersection Observer)
    // ===================================
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Saat elemen terlihat, paksa opacity: 1 (CSS akan menjalankan animasinya)
                entry.target.style.opacity = '1'; 
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Mulai animasi ketika 10% elemen terlihat
    });

    animateElements.forEach(element => {
        // Hanya observasi elemen di luar Hero
        if (!element.closest('.hero')) {
             observer.observe(element);
        } else {
            // Untuk Hero, langsung aktifkan animasi
            element.style.opacity = '1';
        }
    });

    // ===================================
    // 4. Fungsionalitas Button Beli/Chart (Simulasi)
    // ===================================
    const chartBtns = document.querySelectorAll('.chart-btn, .chart-icon-mobile, .buy-btn, .mobile-buy-now-btn');
    chartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            let message = 'Anda telah masuk ke halaman keranjang belanja (Chart)!';
            if (btn.classList.contains('buy-btn')) {
                const productId = e.target.getAttribute('data-product-id');
                message = `Photocard ID: ${productId} telah ditambahkan ke Chart!`;
            } else if (btn.classList.contains('mobile-buy-now-btn')) {
                message = `Mengarahkan Anda ke halaman produk untuk memilih item!`;
            }

            alert(`${message} (Fungsi ini hanya simulasi penambahan ke keranjang)`);
        });
    });
});