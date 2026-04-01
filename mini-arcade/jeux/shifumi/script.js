var app = {
    score: 0,
    scoreComputer: 0,

    init: function() {
        // Sélection des boutons
        document.getElementById('pierre').addEventListener('click', app.play);
        document.getElementById('feuille').addEventListener('click', app.play);
        document.getElementById('ciseau').addEventListener('click', app.play);
        document.getElementById('reset').addEventListener('click', app.reset);
    },

    play: function(event) {
        event.preventDefault();
        // currentTarget garantit qu'on récupère l'ID de l'ancre <a> même si on clique sur l'icône <i>
        var userChoice = event.currentTarget.id;
        var computerChoices = ['pierre', 'feuille', 'ciseau'];
        var computerChoice = computerChoices[Math.floor(Math.random() * 3)];

        app.displayResults(userChoice, computerChoice);
        app.checkWinner(userChoice, computerChoice);
    },

    displayResults: function(user, computer) {
        var display = document.getElementById('affichageChoix');
        display.style.display = "block";
        display.className = "col-8 text-center result-box alert-custom";
        display.innerHTML = `L'ordi a choisi <strong>${computer.toUpperCase()}</strong>.`;
    },

    checkWinner: function(user, computer) {
        var winnerDiv = document.getElementById('gagnant');
        winnerDiv.style.display = "block";
        winnerDiv.className = "col-8 text-center winner-box alert-custom";

        if (user === computer) {
            winnerDiv.innerHTML = "ÉGALITÉ !";
        } else if (
            (user === 'pierre' && computer === 'ciseau') ||
            (user === 'feuille' && computer === 'pierre') ||
            (user === 'ciseau' && computer === 'feuille')
        ) {
            winnerDiv.innerHTML = "GAGNÉ !";
            app.score++;
            document.getElementById('score').textContent = app.score;
        } else {
            winnerDiv.innerHTML = "PERDU !";
            app.scoreComputer++;
            document.getElementById('scoreOrdi').textContent = app.scoreComputer;
        }
    },

    reset: function() {
        app.score = 0;
        app.scoreComputer = 0;
        document.getElementById('score').textContent = "0";
        document.getElementById('scoreOrdi').textContent = "0";
        document.getElementById('affichageChoix').style.display = "none";
        document.getElementById('gagnant').style.display = "none";
    }
};

document.addEventListener('DOMContentLoaded', app.init);