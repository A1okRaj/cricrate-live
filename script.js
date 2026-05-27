function calculateMatch(){

    const runs =
    parseInt(
        document.getElementById("runs").value
    );

    const wickets =
    parseInt(
        document.getElementById("wickets").value
    );

    const oversInput =
    document.getElementById("overs").value;

    const target =
    parseInt(
        document.getElementById("targetInput").value
    );

    if(
        !runs ||
        !oversInput ||
        !target
    ){
        return;
    }

    /* Overs Convert */

    const split =
    oversInput.split(".");

    const overs =
    parseInt(split[0]);

    const balls =
    parseInt(split[1] || 0);

    const totalOvers =
    overs + (balls / 6);

    /* Required RR */

    const runsNeeded =
    target - runs;

    const oversLeft =
    20 - totalOvers;

    const reqRR =
    (runsNeeded / oversLeft)
    .toFixed(2);

    /* Current RR */

    const currentRR =
    (runs / totalOvers);

    /* Prediction */

    const predicted =
    Math.round(currentRR * 20);

    /* Win Chance */

    let winChance = 50;

    if(predicted >= target){

        winChance = 78;

    }else if(reqRR > currentRR + 3){

        winChance = 22;
    }

    /* Commentary */

    let status = "";

    if(winChance >= 70){

        status =
        "🔥 Batting side dominating the chase!";

    }else if(winChance <= 30){

        status =
        "⚠️ Bowling side currently ahead in the game!";

    }else{

        status =
        "👀 Match evenly balanced right now!";
    }

    /* Update UI */

    document.getElementById("mainScore")
    .innerHTML =
    `${runs}/${wickets}`;

    document.getElementById("oversText")
    .innerHTML =
    `${oversInput} Overs`;

    document.querySelector(".target")
    .innerHTML =
    `Target: ${target}`;

    document.getElementById("rr")
    .innerHTML =
    reqRR;

    document.getElementById("prediction")
    .innerHTML =
    predicted;

    document.getElementById("win")
    .innerHTML =
    `${winChance}%`;

    document.getElementById("status")
    .innerHTML =
    status;
}