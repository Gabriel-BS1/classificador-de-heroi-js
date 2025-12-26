const nivel = ["Ferro", "Bronze", "Prata", "Ouro", "Platina", "Ascendente", "Imortal", "Radiante"];

var limites = [1000, 2000, 5000, 7000, 8000, 9000, 10000, Infinity];
var xp = Math.round(Math.random() * 10000);  // Simula diferentes tipos de pontuações.
var nivelAtual;
var nameHero = "Aldor";



for (let i = 0; i < limites.length; i++) {
	if (xp <= limites[i]) {
	    nivelAtual = nivel[i];
		console.log("o herói de nome "  + nameHero + " está no nível de " +  nivelAtual);
        break;
	}
}


