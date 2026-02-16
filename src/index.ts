
// On importe nos classes et fonctions depuis les autres fichiers
import { Playlist } from "./models/Playlist";
import { rechercherTitres } from "./services/MusicAPI";


const main = async () => {
    try {
        // 1. Créez une nouvelle Playlist nommée "Mes Favoris 2025" 
        const maPlaylist = new Playlist("Mes Favoris 2025");
        console.log(`Création de la playlist : ${maPlaylist.nom}`);

        // 2. Lancez une recherche pour "Daft Punk" avec await 
        const chansonsTrouvees = await rechercherTitres("Daft Punk");

        // 3. Ajoutez les chansons trouvées dans votre playlist 
        for (const chanson of chansonsTrouvees) {
            maPlaylist.ajouter(chanson);
        }
        
        console.log("Playlist mise à jour!");

        // 4. Affichez la durée totale de la playlist 
        const dureeTotale = maPlaylist.obtenirDureeTotale();
        console.log(`Durée totale de la playlist : ${dureeTotale} secondes.`);

        // 5. Gestion d'erreur: Tentez une recherche vide "" et capturez l'erreur 
        console.log("Tentative de recherche vide...");
        await rechercherTitres(""); 

    } catch (erreur) {
        // On capture l'erreur avec le catch 
        console.error("Erreur interceptée :", erreur);
    }
};

main();