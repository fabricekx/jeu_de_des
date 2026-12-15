class De {
 constructor(nombreFaces){
    this.nombreFaces=nombreFaces;
 }
    lancer() {   return Math.floor(Math.random()*this.nombreFaces)+1}
};

class Joueur {
    constructor(nom){
        this.nom=nom;
        this.score=0;
        this.pointsTour=0
    }
    ajouterPointsAuScore() { this.score+=this.pointsTour; this.pointsTour=0 };
ajouterPointsauTour(points) { this.pointsTour+=points};
perdrePointsTour() { this.pointsTour=0};
};

class Jeu {
    constructor() {
        this.de= new De(6);
        this.nombreDeTour=0;
this.mesJoueurs = [ new Joueur("Raf la menace"), new Joueur("Alex for sure")];
this.index=0;


    }

    changerJoueur() { this.index==0 ? this.index=1 : this.index=0};

    lancer() {
let joueurEnCours=this.mesJoueurs[this.index];
let resultatLancer= this.de.lancer();
if (resultatLancer==1) { joueurEnCours.perdrePointsTour(); this.changerJoueur(); return }
joueurEnCours.ajouterPointsauTour();
    };

    conserver() {
        let joueurEnCours=this.mesJoueurs[this.index];
        if (joueurEnCours.pointsTour==0) return
        joueurEnCours.ajouterPointsAuScore();
        if (joueurEnCours.score>=30 ) { console.log("Victoire") ; return};
        this.changerJoueur()
 
    }

    actualiserAffichage() {
        
    }

}



let hassan= new Joueur("Hassan le best");
let monDe= new De(6);
let monJeu = new Jeu();
console.log ("Joueur en cours : " + monJeu.mesJoueurs[monJeu.index].nom);
monJeu.changerJoueur()
console.log ("Joueur en cours : " + monJeu.mesJoueurs[monJeu.index].nom);


hassan.ajouterPointsauTour(monDe.lancer());
hassan.ajouterPointsauTour(monDe.lancer());
console.log(hassan.pointsTour);
hassan.ajouterPointsAuScore();
console.log(hassan.pointsTour + "  score: "+ hassan.score );

document.querySelector("#lancer").addEventListener('click', ()=> {monJeu.lancer() });
boutonConserver= document.querySelector("#conserver");
