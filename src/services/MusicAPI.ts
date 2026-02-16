// On importe l'interface et l'enum pour typographier nos fausses données
import { Chanson, StyleMusical } from "../models/Types";

// On exporte une fonction asynchrone qui prend une requête en paramètre 
// Elle promet de renvoyer un tableau de Chansons 
export const rechercherTitres = async (requete: string): Promise<Chanson[]> => {
    
    // 4. Bonus : Gestion de l'erreur si la recherche est vide 
    if (requete === "") {
        return Promise.reject(new Error("Recherche vide interdite")); // On rejette la promesse 
    }

    // 1. Affichage du message de chargement [cite: 32]
    console.log("Recherche en cours sur le serveur...");

    // On crée et on retourne une nouvelle Promesse
    return new Promise((resolve) => {
        // 2. On simule un délai réseau de 2 secondes avec setTimeout 
        setTimeout(() => {
            
            // 3. On crée un tableau de 3 fausses chansons 
            const faussesChansons: Chanson[] = [
                {
                    titre: "One More Time",
                    artiste: "Daft Punk",
                    duree: 320,
                    style: StyleMusical.ELECTRO
                },
                {
                    titre: "Get Lucky",
                    artiste: "Daft Punk",
                    duree: 248,
                    style: StyleMusical.ELECTRO
                },
                {
                    titre: "Bohemian Rhapsody",
                    artiste: "Queen",
                    duree: 354,
                    style: StyleMusical.ROCK
                }
            ];
            
            // On valide (résout) la promesse en renvoyant nos fausses chansons 
            resolve(faussesChansons);
            
        }, 2000); // 2000 millisecondes = 2 secondes 
    });
};