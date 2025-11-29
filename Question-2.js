function filterExpired(items) {
  const now = Date.now();
  return items.filter((item) => item.expireAt > now);
}

const items = [{ value: "data", expireAt: 1764385871929 }];
const items1 = [{ value: " ", expireAt: "" }];
console.log(filterExpired(items));
console.log(filterExpired(items1));
