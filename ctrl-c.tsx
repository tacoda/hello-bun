process.on("SIGINT", () => {
  console.log("Ctrl-C was pressed");
  process.exit();
});

while (true) {
  console.log("Looping");
}
