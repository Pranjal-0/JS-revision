// function hi(){

//     return  hi
// }
// console.log(hi,"you")

const football = {
    name: "messi",
    won : "world cup",

    introduction(){
        return `Hi i am ${this.name} & i won ${this.won}`
    }
}

// console.log(football.introduction())



const liverpool = {
    manager : "Andoni Iraola",
    competion: ["FA cup","UCL","PL","Carabao Cup"],
    playingAt(){
        this.competion.map ((e)=>{ //loops ke andr arrow function ka access hoga detach functions
            console.log(`${this.manager} is managing liverpool in  ${e}`)
        })
    }
}

// liverpool.playingAt();


const football1={
    striker: "isak",
    liverpool1(){
        console.log(`${this.striker} plays for liverpool`)

        function forword(){ // regular function ke nhi ata this
            console.log(`${this.striker} score goals`)
        }
        forword()
        //this cannot read nested objects
        const whoScoresGoals = ()=>{
            console.log(`${this.striker} score goals`)
        }
        // what!!!!!! in function we are using arrow function  
        whoScoresGoals();
    }
}

// football1.liverpool1()

// Regular function: gets its own this based on how it’s called. Here, forword() is called by itself, so it isn’t called as a method of football1. In Node.js, its this won’t be football1, so this.striker is undefined.
// Arrow function: doesn’t create its own this. It uses the this from the surrounding scope—in this case, liverpool1(), where this is football1.




// detach methods

const liverpool3 = {
    goal: "isak",

    goals(){
        return `${this.goal} scored`
    }
}

const detachedgoal = liverpool3.goals

console.log(detachedgoal()) // undefined ref lost
