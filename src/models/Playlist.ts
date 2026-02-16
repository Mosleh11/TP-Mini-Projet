// On importe l'interface Chanson qu'on a créée juste avant
import { Chanson } from "./Types";

export class Playlist {
    // Les propriétés de notre playlist
    public nom: string;
    private titres: Chanson[];

    // Le constructor est la fonction qui s'exécute quand on crée une NOUVELLE playlist
    constructor(nom: string) {
        this.nom = nom;
        this.titres = []; // Au départ, la playlist est vide
    }

    // --- Les Méthodes ---

    // 1. Ajouter une chanson
    public ajouter(chanson: Chanson): void {
        this.titres.push(chanson);
    }

    // 2. Retirer une chanson via son index
    public retirer(index: number): void {
        // La méthode splice modifie le tableau en retirant 1 élément à la position 'index'
        this.titres.splice(index, 1);
    }

    // 3. Obtenir la durée totale
    public obtenirDureeTotale(): number {
        // On calcule la somme des durées de toutes les chansons
        let total = 0;
        for (let chanson of this.titres) {
            total += chanson.duree;
        }
        return total;
        
        
    }
}