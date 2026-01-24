document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Magnetic Buttons ---
    const magneticBtns = document.querySelectorAll('.magnetic-btn, .btn-small, .btn-large, .nav-links a');

    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Strength of the pull
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // --- 2. 3D Poster Parallax Effect ---
    const posterContainer = document.querySelector('.poster-container');
    const heroSection = document.querySelector('.hero-section');

    if (posterContainer && heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            posterContainer.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        // Reset on leave
        heroSection.addEventListener('mouseleave', () => {
            posterContainer.style.transition = "all 0.5s ease";
            posterContainer.style.transform = `rotateY(0deg) rotateX(0deg)`;
        });

        // Remove transition on enter to make it snappy
        heroSection.addEventListener('mouseenter', () => {
            posterContainer.style.transition = "none";
        });
    }

    // --- 3. Text Reveal Animation (Split chars) ---
    // Note: We need to wrap text for this. Let's do a simple fade-in for now via CSS, 
    // but we can add cursor logic here if needed. 
    // The CSS `highlight` kinetic effect handles the "fill" animation on hover.


    // --- 4. Force Download (Kept from previous steps) ---
    const downloadBtn = document.querySelector('.btn-large[download]');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const url = downloadBtn.getAttribute('href');
            const filename = downloadBtn.getAttribute('download');

            try {
                const response = await fetch(url);
                const blob = await response.blob();
                const blobUrl = window.URL.createObjectURL(blob);

                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                window.URL.revokeObjectURL(blobUrl);
            } catch (err) {
                console.error("Download failed, fallback to default", err);
                window.location.href = url;
            }
        });
    }

    // Scroll reveal legacy support just in case
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });
    document.querySelectorAll('.glass-card').forEach(el => observer.observe(el));
});
