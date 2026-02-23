// Sélection des cards Pokémon dans ton HTML
const cards = document.querySelectorAll(".pokedex .pokemon");

// Sélection de la seconde section (pour afficher les détails)
const detailsSection = document.querySelector("main section:nth-of-type(2)");

// Parcours de chaque card pour ajouter un click
cards.forEach(card => {
    card.addEventListener("click", () => {

        // Récupération des infos de la card
        const nom = card.querySelector("h3").textContent;
        const type = card.querySelectorAll("p")[0].textContent;
        const pv = card.querySelectorAll("p")[1].textContent;
        const image = card.querySelector("img").src;

        // Affichage dans la section détails
        detailsSection.innerHTML = `
            <h2>${nom}</h2>
            <img src="${image}" width="150">
            <p>${type}</p>
            <p>${pv}</p>
        `;
    });
});