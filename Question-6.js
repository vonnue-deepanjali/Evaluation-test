function encryption(str) {
  let result = "";
  let count = 1;

  for (let i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      result += str[i - 1] + count;
      count = 1;
    }
  }

  return result;
}

function decryption(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    const character = str[i];
    let num = "";

    while (!isNaN(str[i + 1])) {
      num += str[++i];
    }

    result += character.repeat(Number(num));
  }
  return result;
}

function stringCompressionTool(input, type) {
  if (type === "encrypt") return encryption(input);
  if (type === "decrypt") return decryption(input);

  return input;
}

console.log(stringCompressionTool("aaabbbbcc", "encrypt"));
console.log(stringCompressionTool("a3b4c2", "decrypt"));

// test case

const testCases = [
  {
    input: "aaabbbbcc",
    type: "encrypt",
    output: "a3b4c2",
  },
  {
    input: "a3b4c2",
    type: "decrypt",
    output: "aaabbbbcc",
  },
  {
    input: "Helloo",
    type: "encrypt",
    output: "H1e1l2o2",
  },
  {
    input: "H1e1l2o2",
    type: "decrypt",
    output: "Helloo",
  },
  {
    input: "H3425d9",
    type: "encrypt",
    output: "H131412151d191",
  },
  {
    input: "H10d9",
    type: "decrypt",
    output: "HHHHHHHHHHddddddddd",
  },
];

testCases.forEach((testcase, index) => {
  const result = stringCompressionTool(testcase.input, testcase.type);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
