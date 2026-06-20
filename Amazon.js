// ===== left / right scroll buttons =====
document.getElementById('left-btn').addEventListener('click', () => {
    window.location.href = 'Amazon.html';
});

document.getElementById('right-btn').addEventListener('click', () => {
    window.location.href = 'Amazon2.html';
});

document.getElementById('Sign').addEventListener('click', () => {
    window.location.href = 'Login.html';
});

document.getElementById('order').addEventListener('click', () => {
    window.location.href = 'orderForm.html'; // fixed casing to match actual filename
});

// ===== mobile hamburger menu =====
const navToggle = document.getElementById('nav-toggle');
const navSignin = document.getElementById('nav-signin-mobile');
if (navToggle && navSignin) {
    navToggle.addEventListener('click', () => {
        navSignin.classList.toggle('show-mobile');
    });
}

// ===== Image click-to-zoom modal =====
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const caption = document.getElementById('caption');
const closeBtn = document.getElementById('closeModal');

const productImages = document.querySelectorAll('.box-img, .box-c-img, .box-s-img');
productImages.forEach(img => {
    img.addEventListener('click', function () {
        modal.style.display = 'block';
        modalImg.src = this.style.backgroundImage.slice(5, -2);
        const label = this.parentElement.querySelector('h2, p');
        caption.innerHTML = label ? label.innerText : '';
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modal.style.display = 'none';
    }
});
