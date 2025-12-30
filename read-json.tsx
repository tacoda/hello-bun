const path = "./file.json";
const file = Bun.file(path);

const contents = await file.json();
// { name: "my-package" }
console.log(contents);

//file.type; // => "application/json;charset=utf-8";
//console.log(file.type);
