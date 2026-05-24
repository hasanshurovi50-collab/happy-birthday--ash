function openLetter() {
    const box = document.getElementById('gift-box');
    const letter = document.getElementById('letter');
    
    // বক্স সরিয়ে চিঠি দেখানো
    box.style.opacity = '0';
    setTimeout(() => {
        box.style.display = 'none';
        letter.classList.remove('hidden');
    }, 500);
} 