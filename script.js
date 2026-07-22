const boutonsFiltres = document.querySelectorAll(".filtre");
const blocsGalerie = document.querySelectorAll(".bloc-galerie");

boutonsFiltres.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const cible = bouton.dataset.cible;

    boutonsFiltres.forEach((btn) => btn.classList.remove("actif"));
    blocsGalerie.forEach((bloc) => bloc.classList.remove("actif"));

    bouton.classList.add("actif");
    document.getElementById(cible).classList.add("actif");
  });
});