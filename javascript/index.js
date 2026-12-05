// This will print in the wrong order.
// We added it as an example and to test that the arrays from data.js are loaded

// 🚨🚨🚨 Comment out the below code before you start working on the code

// Out of sync
 /* 
  getInstruction("mashedPotatoes", 0, (step1) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step1}</li>`;
  }, (error) => console.log(error));
  
  getInstruction("mashedPotatoes", 1, (step2) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step2}</li>`;
  }, (error) => console.log(error));
  
  getInstruction("mashedPotatoes", 2, (step3) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step3}</li>`;
  }, (error) => console.log(error));
  
  getInstruction("mashedPotatoes", 3, (step4) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step4}</li>`;
  }, (error) => console.log(error));
  
  getInstruction("mashedPotatoes", 4, (step5) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step5}</li>`;
    document.querySelector("#mashedPotatoesImg").removeAttribute("hidden");
  }, (error) => console.log(error));
  */


// Iteration 1 - using callbacks
  getInstruction('mashedPotatoes', 0, (step1) => {
    document.querySelector("#mashedPotatoes").innerHTML += `<li>${step1}</li>`

    getInstruction('mashedPotatoes', 1, (step2) => {
      document.querySelector("#mashedPotatoes").innerHTML += `<li>${step2}</li>`

      getInstruction('mashedPotatoes', 2, (step3) => {
        document.querySelector("#mashedPotatoes").innerHTML += `<li>${step3}</li>`

        getInstruction('mashedPotatoes', 3, (step4) => {
          document.querySelector("#mashedPotatoes").innerHTML += `<li>${step4}</li>`

          getInstruction('mashedPotatoes', 4, (step5) => {
            document.querySelector("#mashedPotatoes").innerHTML += `<li>${step5}</li>`
            document.querySelector("#mashedPotatoes").innerHTML += `<li>Mashed potatos are ready!</li>`
            document.querySelector("#mashedPotatoesImg").removeAttribute("hidden")
            

          });

        });

      });

    });

    
  });
  

// Iteration 2 - using promises
obtainInstruction('steak', 0)
  .then( (step1) => {
    document.querySelector("#steak").innerHTML += `<li>${step1}</li>`
    obtainInstruction('steak', 1)
      .then( (step2) => {
        document.querySelector("#steak").innerHTML += `<li>${step2}</li>`
        obtainInstruction('steak', 2)
          .then( (step3) => {
            document.querySelector("#steak").innerHTML += `<li>${step3}</li>`
            obtainInstruction('steak', 3)
              .then( (step4) => {
                document.querySelector("#steak").innerHTML += `<li>${step4}</li>`
                obtainInstruction('steak', 4)
                  .then( (step5) => {
                    document.querySelector("#steak").innerHTML += `<li>${step5}</li>`
                    document.querySelector("#steak").innerHTML += `<li>Stake is ready!</li>`
                    document.querySelector("#steakImg").removeAttribute("hidden")
                  })
              })
          })
      })
  })

// Iteration 3 using async/await
async function makeBroccoli() {
  const list = document.querySelector("#broccoli")
  const img = document.querySelector("#broccoliImg")

  const step1 = await obtainInstruction("broccoli", 0)
  list.innerHTML += `<li>${step1}</li>`

  const step2 = await obtainInstruction("broccoli", 1)
  list.innerHTML += `<li>${step2}</li>`

  const step3 = await obtainInstruction("broccoli", 2)
  list.innerHTML += `<li>${step3}</li>`

  const step4 = await obtainInstruction("broccoli", 3)
  list.innerHTML += `<li>${step4}</li>`

  const step5 = await obtainInstruction("broccoli", 4)
  list.innerHTML += `<li>${step5}</li>`
  list.innerHTML += `<li>Broccoli is ready!</li>`
  img.removeAttribute("hidden")
}

makeBroccoli()

//
const brusselsSproutsSteps = [
  obtainInstruction("brusselsSprouts", 0),
  obtainInstruction("brusselsSprouts", 1),
  obtainInstruction("brusselsSprouts", 2),
  obtainInstruction("brusselsSprouts", 3),
  obtainInstruction("brusselsSprouts", 4),
  obtainInstruction("brusselsSprouts", 5),
  obtainInstruction("brusselsSprouts", 6),
  obtainInstruction("brusselsSprouts", 7),
]

const brusselsSproutsList = document.querySelector("#brusselsSprouts")

Promise.all(brusselsSproutsSteps).then((steps) => {
  steps.forEach((step) => {
    brusselsSproutsList.innerHTML += `<li>${step}</li>`
  })
  brusselsSproutsList.innerHTML += "<li>Brussels sprouts are ready!</li>"
  document.querySelector("#brusselsSproutsImg").removeAttribute("hidden")
})
