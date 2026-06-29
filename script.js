
// Système simple pour le menu responsive (Burger menu)
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

// Animation simple au clic sur les boutons "LEARN MORE"
const orangeButtons = document.querySelectorAll('.btn-orange, .btn-orange-small');

orangeButtons.forEach(button => {
    button.addEventListener('click', () => {
        alert("Redirection en cours vers les détails de nos produits frais !");
    });
});/* --- Palette Graphique et Reset --- */
const images = [
    "img/jus 1.jpg",
    "img/jus 2.jpg",
    "img/jus 3.jpg",
    "img/jus 4.jpg",
    "img/jus 5.jpg"
];
let index = 0;
function changeImage() {
    index++;

    if ( index >= images.length){
        index = 0;  
    }
    document.getElementById("slide").src = images[index];
}
setInterval(changeImage, 3000);
