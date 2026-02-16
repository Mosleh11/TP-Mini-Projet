"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Playlist = void 0;
var Playlist = /** @class */ (function () {
    // Le constructor est la fonction qui s'exécute quand on crée une NOUVELLE playlist
    function Playlist(nom) {
        this.nom = nom;
        this.titres = []; // Au départ, la playlist est vide
    }
    // --- Les Méthodes ---
    // 1. Ajouter une chanson
    Playlist.prototype.ajouter = function (chanson) {
        this.titres.push(chanson);
    };
    // 2. Retirer une chanson via son index
    Playlist.prototype.retirer = function (index) {
        // La méthode splice modifie le tableau en retirant 1 élément à la position 'index'
        this.titres.splice(index, 1);
    };
    // 3. Obtenir la durée totale
    Playlist.prototype.obtenirDureeTotale = function () {
        // On calcule la somme des durées de toutes les chansons
        var total = 0;
        for (var _i = 0, _a = this.titres; _i < _a.length; _i++) {
            var chanson = _a[_i];
            total += chanson.duree;
        }
        return total;
    };
    return Playlist;
}());
exports.Playlist = Playlist;
