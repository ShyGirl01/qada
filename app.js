const champ = document.getElementById('date');
const liste = document.getElementById('liste');
const compteur = document.getElementById('compteur');

let jours = JSON.parse(localStorage.getItem('qada')) || [];

function afficher() {
    jours.sort((a, b) => b.date.localeCompare(a.date));
    localStorage.setItem('qada', JSON.stringify(jours)); // sauvegarde
    liste.innerHTML = '';

    jours.forEach((jour) => {
        const texte = new Date(jour.date + 'T00:00').toLocaleDateString('fr-FR',
            { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

        const li = document.createElement('li');
        li.innerHTML = `${texte} <label><input type="checkbox"> Rattrapé</label>`;

        const caseACocher = li.querySelector('input');
        caseACocher.checked = jour.fait;
        caseACocher.addEventListener('change', () => {
            jour.fait = caseACocher.checked;
            afficher();
        });
        const supprimer = document.createElement('button');
        supprimer.textContent = '✕';
        supprimer.className = 'supprimer';
        supprimer.addEventListener('click', () => {
            jours = jours.filter((j) => j !== jour);
            afficher();
        });
        li.appendChild(supprimer);
        liste.appendChild(li);
    });

    compteur.textContent = jours.filter((jour) => !jour.fait).length;
}

const faits = jours.filter((jour) => jour.fait).length;
const barre = document.getElementById('barre');
barre.max = jours.length || 1;
barre.value = faits;
document.getElementById('detail').textContent =
    `Rattrapés : ${faits} sur ${jours.length}`;

document.getElementById('ajouter').addEventListener('click', () => {
    if (!champ.value) return;
    jours.push({ date: champ.value, fait: false });
    champ.value = '';
    afficher();
});

afficher();

document.getElementById('commencer').addEventListener('click', () => {
    document.getElementById('bienvenue').remove();
});
