const citations = [
    "la vie est belle",
    "le bonheur est dans le voyage",
    "l'amour est la clé du bonheur",
    "La liberté est un droit fondamental",
    "le savoir est pouvoir",
];

const boutonCitation = document.getElementById("boutonCitation");
const citationElement = document.getElementById("citation");

boutonCitation.addEventListener("click", function() {
    const indexAleatoire = Math.floor(Math.random() * citations.length);
    citationElement.textContent = citations[indexAleatoire];
});