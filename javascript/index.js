
// ITERATION 1 - Using callbacks
// Mashed potatoes

getInstruction("mashedPotatoes", 0, (step1) => {
  document.querySelector("#mashedPotatoes").innerHTML += `<li>${step1}</li>`;

  getInstruction("mashedPotatoes", 1, (step2) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step2}</li>`;

    getInstruction("mashedPotatoes", 2, (step3) => {
      document.querySelector("#mashedPotatoes").innerHTML += `<li>${step3}</li>`;

      getInstruction("mashedPotatoes", 3, (step4) => {
        document.querySelector("#mashedPotatoes").innerHTML += `<li>${step4}</li>`;

        getInstruction("mashedPotatoes", 4, (step5) => {
          document.querySelector("#mashedPotatoes").innerHTML += `<li>${step5}</li>`;
          document.querySelector("#mashedPotatoes").innerHTML += `<li>Mashed potatoes are ready!</li>`;

          // Bonus: Show mashed potatoes image
          document.querySelector("#mashedPotatoesImg").removeAttribute("hidden");
        }, (error) => console.log(error));
      }, (error) => console.log(error));
    }, (error) => console.log(error));
  }, (error) => console.log(error));
}, (error) => console.log(error));


// ITERATION 2 - Using promises
// Steak

obtainInstruction("steak", 0)
  .then((step1) => {
    document.querySelector("#steak").innerHTML += `<li>${step1}</li>`;
    return obtainInstruction("steak", 1);
  })
  .then((step2) => {
    document.querySelector("#steak").innerHTML += `<li>${step2}</li>`;
    return obtainInstruction("steak", 2);
  })
  .then((step3) => {
    document.querySelector("#steak").innerHTML += `<li>${step3}</li>`;
    return obtainInstruction("steak", 3);
  })
  .then((step4) => {
    document.querySelector("#steak").innerHTML += `<li>${step4}</li>`;
    return obtainInstruction("steak", 4);
  })
  .then((step5) => {
    document.querySelector("#steak").innerHTML += `<li>${step5}</li>`;
    return obtainInstruction("steak", 5);
  })
  .then((step6) => {
    document.querySelector("#steak").innerHTML += `<li>${step6}</li>`;
    return obtainInstruction("steak", 6);
  })
  .then((step7) => {
    document.querySelector("#steak").innerHTML += `<li>${step7}</li>`;
    return obtainInstruction("steak", 7);
  })
  .then((step8) => {
    document.querySelector("#steak").innerHTML += `<li>${step8}</li>`;
    document.querySelector("#steak").innerHTML += `<li>Steak is ready!</li>`;

    // Bonus: Show steak image
    document.querySelector("#steakImg").removeAttribute("hidden");
  })
  .catch((error) => console.log(error));


// ITERATION 3 - Using async/await
// Broccoli

async function makeBroccoli() {
  try {
    for (let step = 0; step < 7; step++) {
      const instruction = await obtainInstruction("broccoli", step);
      document.querySelector("#broccoli").innerHTML += `<li>${instruction}</li>`;
    }

    document.querySelector("#broccoli").innerHTML += `<li>Broccoli is ready!</li>`;

    // Bonus: Show broccoli image
    document.querySelector("#broccoliImg").removeAttribute("hidden");
  } catch (error) {
    console.log(error);
  }
}

makeBroccoli();


// BONUS ITERATION 5 - Using Promise.all
// Brussels sprouts

const brusselsSproutsPromises = [];

for (let step = 0; step < 8; step++) {
  brusselsSproutsPromises.push(obtainInstruction("brusselsSprouts", step));
}

Promise.all(brusselsSproutsPromises)
  .then((instructions) => {
    instructions.forEach((instruction) => {
      document.querySelector("#brusselsSprouts").innerHTML += `<li>${instruction}</li>`;
    });

    document.querySelector("#brusselsSprouts").innerHTML += `<li>Brussels sprouts are ready!</li>`;

    // Bonus: Show Brussels sprouts image
    document.querySelector("#brusselsSproutsImg").removeAttribute("hidden");
  })
  .catch((error) => console.log(error));
