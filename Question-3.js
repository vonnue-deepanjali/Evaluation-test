function formatBytes(bytes) {
  if (bytes === 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  const value = bytes / Math.pow(1024, index);
  return value.toFixed(2) + " " + units[index];
}

const bytes = 1024;
console.log(formatBytes(bytes));

// test case

const testCases = [
  {
    input: 1500,
    output: "1.46 KB",
  },
  {
    input: 500,
    output: "500.00 B",
  },
  {
    input: 2500,
    output: "2.44 KB",
  },
  {
    input: 50000000000,
    output: "46.57 GB",
  },
  {
    input: 500000000,
    output: "476.84 MB",
  },
  {
    input: 1000000000000000,
    output: "909.49 TB",
  },
];

testCases.forEach((testcase, index) => {
  const result = formatBytes(testcase.input);
  const passed = JSON.stringify(result) === JSON.stringify(testcase.output);

  console.log(`Testcase ${index + 1}: ${passed ? "Passed" : "Failed"}`);
});
