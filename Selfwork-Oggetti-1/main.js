let persona = {
    nome: 'Michele',
    cognome: 'Lavermicocca',
    età: '32',

    presentazione(){
        return "Ciao, sono " + this.nome + " " + this.cognome + " ed ho " + this.età + " anni";
    }    
}

console.log(persona.presentazione());