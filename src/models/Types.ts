// 1. L'Enumération pour le style musical
export enum StyleMusical {
    ROCK = "ROCK",
    POP = "POP",
    ELECTRO = "ELECTRO",
    HIPHOP = "HIPHOP"
}

// 2. L'Interface pour définir ce qu'est une Chanson
export interface Chanson {
    titre: string;
    artiste: string;
    duree: number; 
    style: StyleMusical;
}