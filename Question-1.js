function AnalyzeHeatmap(heatmap) {
  let maxTemp = -Infinity;
  let minTemp = Infinity;
  let sum = 0;
  let count = 0;

  let hottestPoint = null;
  let coldestPoint = null;

  for (let i = 0; i < heatmap.length; i++) {
    for (let j = 0; j < heatmap[i].length; j++) {
      const temperature = heatmap[i][j];
      sum += temperature;
      count++;

      if (temperature > maxTemp) {
        maxTemp = temperature;
        hottestPoint = [i, j];
      }

      if (temperature < minTemp) {
        minTemp = temperature;
        coldestPoint = [i, j];
      }
    }
  }

  return {
    maxTemp,
    minTemp,
    averageTemp: Number((sum / count).toFixed(1)),
    hottestPoint,
    coldestPoint,
  };
}

console.log(
  AnalyzeHeatmap([
    [30, 32, 35],
    [28, 40, 33],
    [31, 36, 38],
  ])
);

// test case

const testCases = [
  {
    input: [
      [30, 32, 35],
      [28, 40, 33],
      [31, 36, 38],
    ],
    output: {
      maxTemp: 40,
      minTemp: 28,
      averageTemp: 33.7,
      hottestPoint: [1, 1],
      coldestPoint: [1, 0],
    },
  },
  {
    input: [
      [33, 45, 21],
      [22, 40, 21],
      [29, 78, 70],
      [17, 11, 14],
    ],
    output: {
      maxTemp: 78,
      minTemp: 11,
      averageTemp: 33.4,
      hottestPoint: [2, 1],
      coldestPoint: [3, 1],
    },
  },
  {
    input: [
      [13, 5, 20],
      [9, 44, 24],
    ],
    output: {
      maxTemp: 44,
      minTemp: 5,
      averageTemp: 19.2,
      hottestPoint: [1, 1],
      coldestPoint: [0, 1],
    },
  },
  {
    input: [[11, 9, 8]],
    output: {
      maxTemp: 11,
      minTemp: 8,
      averageTemp: 9.3,
      hottestPoint: [0, 0],
      coldestPoint: [0, 2],
    },
  },
  {
    input: [[0, 0, 0]],
    output: {
      maxTemp: 0,
      minTemp: 0,
      averageTemp: 0,
      hottestPoint: [0, 0],
      coldestPoint: [0, 0],
    },
  },
];

testCases.forEach((testcase, index) => {
  const result = AnalyzeHeatmap(testcase.input);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
