/*
  Write your functions here!

  Each function should:
  - Be exported so tests can use it
  - Follow the exact specifications
  - Pass all test cases
  - Use descriptive variable names
  - Have no linting errors
*/

// ============================================
// Question 1: petJudger
// ============================================

const petJudger = (petBreed, petName) => {
  if (petBreed === undefined || petName === undefined) {
    console.log("Missing information. Please provide a valid pet.");
  } else if (petBreed === "dog") {
    console.log(`I love dogs! ${petName} is so cute!`);
  } else if (petBreed === "cat") {
    console.log(`I love cats! ${petName} is so cute!`);
  } else if (petBreed === "turtle") {
    console.log(`Who doesn't love a good turtle? ${petName} is the tops.`);
  } else if (petBreed === "snake") {
    console.log(`Not a fan, please take ${petName} and leave.`);
  } else {
    console.log("What an...interesting pet.");
  }

};

// ============================================
// Question 2: loopFromOneUpToAnother
// ============================================

const loopFromOneUpToAnother = (firstNum, secondNum) => {
  for (let i = firstNum; i < secondNum; i++) {
    console.log(i);
  }
};

// ============================================
// Question 3: shoutEveryLetterForLoop
// ============================================

const shoutEveryLetterForLoop = (str) => {
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    console.log(char.toUpperCase() + "!");
  }
};
console.log(shoutEveryLetterForLoop("hi"));
// ============================================
// Question 4: letterCaseCounts
// ============================================

const letterCaseCounts = (str) => {
  let newStr = str.split("");
  const trackerObj = { lowercase: 0, uppercase: 0, neither: 0 };
  for (let i = 0; i < str.length; i++) {
    const char = str[i];

    if (char >= 'a' && char <= 'z') {
      trackerObj.lowercase++;
    } else if (char >= 'A' && char <= 'Z') {
      trackerObj.uppercase++;
    } else {
      trackerObj.neither++;
    }
  }
  return trackerObj;
};

// ============================================
// Question 5: getNamesOfGreedyGnomes
// ============================================

const getNamesOfGreedyGnomes = (gnomes) => {
  // Using array index to access different gnome objects, with
  // their description and stolen decoratiion
  // if the gnomes stolen decorations is < 1, they "greedy"
  // when returnings, you must return an array giving only the
  // names of each greedy gnome
  let result = [];

  for (let i = 0; i < gnomes.length; i++) {
    if (gnomes[i].stolenDecorations.length > 1) {
      result.push(gnomes[i].name);
    }


  }
  return result;
};

// ============================================
// Exports
// ============================================

module.exports = {
  petJudger,
  loopFromOneUpToAnother,
  shoutEveryLetterForLoop,
  letterCaseCounts,
  getNamesOfGreedyGnomes,
};
