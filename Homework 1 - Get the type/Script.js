function getType(value) {
  const type = typeof value;
  console.log(type);
  return type;
}

getType({ name: "Tijana" }); // object
getType(true);               // boolean
getType(42);                 // number
getType("hello");            // string
getType(undefined);          // undefined