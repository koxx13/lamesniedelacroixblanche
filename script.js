const boutonsFiltres = document.querySelectorAll(".filtre");
const blocsGalerie = document.querySelectorAll(".bloc-galerie");

if (boutonsFiltres.length && blocsGalerie.length) {
  boutonsFiltres.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const cible = bouton.dataset.cible;
      const blocCible = document.getElementById(cible);

      if (!blocCible) return;

      boutonsFiltres.forEach((btn) => btn.classList.remove("actif"));
      blocsGalerie.forEach((bloc) => bloc.classList.remove("actif"));

      bouton.classList.add("actif");
      blocCible.classList.add("actif");
    });
  });
}