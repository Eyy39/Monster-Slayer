import React from "react";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------

  const [playerHealth, setPlayerHealth] = React.useState(100);
  const [monsterHealth, setMonsterHealth] = React.useState(100);
  const [logs, setLog] = React.useState([]);
  const [gameOver, setGameOver] = React.useState(false);
  const [count, setCount] = React.useState(0);

  // ----------------------------------------------------------------------------------------------------------
  // BUTTONS EVENT FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  function Attack(){
    const playerDmg = getRandomValue(5,12);
    const monsterDmg = getRandomValue(5,12);

    if(playerHealth - monsterDmg < 0){
      setPlayerHealth(0);
      setMonsterHealth(prev => prev - playerDmg);
    }else if(monsterHealth - playerDmg < 0){
      setMonsterHealth(0);
      setPlayerHealth(prev => prev - monsterDmg);
    }else{
      setPlayerHealth(prev => prev - monsterDmg);
      setMonsterHealth(prev => prev - playerDmg);
    }

    setLog(prev =>[
      createLogAttack(true, playerDmg),
      createLogAttack(false, monsterDmg),
      ...prev
    ]);
    setCount(prev => prev + 1);
  }

  function SpecialAttack(){
    if(count < 3) return;
    const playerDmg = getRandomValue(8,25);
    const monsterDmg = getRandomValue(8,25);

    setPlayerHealth(prev => prev - playerDmg);
    setMonsterHealth(prev => prev - monsterDmg);
    setLog(prev => [
      createLogAttack(true, playerDmg),
      createLogAttack(false, monsterDmg),
      ...prev
    ]);
    setCount(0);

  }

  function Heal(){
    const playerHeal = getRandomValue(8,15);
    const monsterDmg = getRandomValue(8,15);

    if(playerHealth == 100){
      return(
        setPlayerHealth(prev => prev - monsterDmg),
        setLog(prev => [
          createLogAttack(true, monsterDmg),
          ...prev
        ]),
        setCount(prev => prev + 1)
      )
    }
    
    if(playerHealth + playerHeal > 100){
      setPlayerHealth(100);
    }else{
      setPlayerHealth(prev => prev + playerHeal);
    }
    setPlayerHealth(prev => prev - monsterDmg);

    setLog(prev => [
      createLogHeal(playerHeal),
      createLogAttack(true, monsterDmg),
      ...prev
    ]);
    setCount(prev => prev + 1);
  }

  function KillYourSelf(){
    setPlayerHealth(0);
  }
  // ----------------------------------------------------------------------------------------------------------
  // JSX FUNCTIONS
  // ----------------------------------------------------------------------------------------------------------

  function renderGameOver(){
    if(gameOver) {
      return null;
    }
    if(playerHealth <= 0 && monsterHealth <= 0){
      setGameOver(true);
    }
    return(
      <section className="container">
        <h2>Game Over</h2>
        <h3>{playerHealth === 0 && monsterHealth === 0 ? "It's a draw!" : playerHealth <= 0 ?
         "Monster has won!" : "Player has won!" }</h3>
        <button onClick={() => window.location.reload()}>New Game</button>
      </section>
    )
  }
  // ----------------------------------------------------------------------------------------------------------
  // MAIN  TEMPLATE
  // ----------------------------------------------------------------------------------------------------------
  return <>
  <div>
      <section  className="container">
        <h2>Player Health:</h2>
          <div className="healthbar"> 
            <div className="healthbar__value" style={{width: `${playerHealth}%` }}>{playerHealth}</div>
          </div>
        </section>
        <section  className="container">
          <h2>Monster Health:</h2>
          <div className="healthbar">
            <div className="healthbar__value" style={{ width: `${monsterHealth}%` }}>{monsterHealth}</div>
          </div>
        </section>

        {
          (playerHealth > 0 && monsterHealth > 0) ? 
          <section id="controls">
            <button onClick={Attack}>Attack</button>
            <button disabled={count < 3} onClick={SpecialAttack}>Special Attack</button>
            <button onClick={Heal}>Heal</button>
            <button onClick={KillYourSelf}>Kill Your Self</button>
          </section> : renderGameOver()
        }

        <section id="log" className="container">
          <h2>Battle logs</h2>
          <ul >
            {logs.map((log, index) => (
              <li key={index} >
                <span className={log.isPlayer ? "log--player" : "log--monster"}>
                  {log.isPlayer ? "Player" : "Monster"}
                </span>
                <span className={log.isDamage ? "log--damage" : "log--heal"}>
                  {log.text}
                </span>
              </li>
            ))}
          </ul>
        </section>
    </div>
  </>;
}

export default Game;
