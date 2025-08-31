document.addEventListener('DOMContentLoaded', function() {
    // Para no2.html: el botón NO se mueve al intentar hacer clic
    const btnRandom = document.getElementById('btn-random');
    if (btnRandom) {
        btnRandom.addEventListener('mouseenter', function(e) {
            btnRandom.style.position = 'absolute';
            btnRandom.style.top = Math.random() * 300 + 'px';
            btnRandom.style.left = Math.random() * 200 + 'px';
        });
    }

    // Para index.html: el botón NO se mueve
    const noBtn = document.querySelector('.btn a[href="no1.html"]');
    if (noBtn) {
        noBtn.addEventListener('mouseenter', function() {
            noBtn.style.position = 'absolute';
            noBtn.style.top = Math.random() * 300 + 'px';
            noBtn.style.left = Math.random() * 200 + 'px';
        });
    }
});