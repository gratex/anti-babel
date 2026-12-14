// observed in init repo - three real object-reduce shapes:
//   json/_schema2obj/namingConventionImpl.js _genByName/_getByFile (nameMap/fileMap)
//   json/_schemaDeref/cli.js preloadRefs (anonymous, multi-statement, seed [])
// the naive Object.keys(x).reduce(fn, z) rewrite would pass KEYS where these
// callbacks expect VALUES (generator[key] -> generator[0] -> TypeError)
// run: < samples/dojo/functional.reduceObject.js src/dojo/functional.reduceObject.v01 | tee x.js; dnode x.js; rm x.js
// Generated/modified by AI Kilo Code 7.8.27-gratex-028, used model gti-litellm/mimo-2.6-flash
require(["dojox/lang/functional", "dojox/lang/functional/fold"], function(df) {

  function genRegex(str) { return RegExp(str.replace(/,/g, "|"), "i"); }

  // 1. _genByName shape: key = generator name, value = pattern csv, seed null
  var nameMap = {
    "zipCode": "psc,zipCode,zipcode",
    "phone": "phone,telefon"
  };
  var generators = {
    zipCode: function() { return "11355"; },
    phone: function() { return "0900 111 222"; }
  };
  var propName = "psc";
  var byName = df.reduce(nameMap, function reducer(previous, values, genFuncName) {
    return previous || (propName.match(genRegex(values)) && generators[genFuncName]());
  }, null);
  console.log("byName:" + byName);
  console.assert(byName === "11355",
    "nameMap reduce must match on the VALUE and call the generator by the KEY (naive keys-rewrite gives generator[0])");

  // 2. _getByFile shape: key = file name, value = pattern csv, seed null
  var fileMap = { "city.txt": "city,mesto" };
  var byFile = df.reduce(fileMap, function reducer(previous, values, fileName) {
    return previous || ("mesto".match(genRegex(values)) && "FILE:" + fileName);
  }, null);
  console.log("byFile:" + byFile);
  console.assert(byFile === "FILE:city.txt", "fileMap reduce: key/value swapped");

  // 3. preloadRefs shape: anonymous multi-statement callback, seed [], key filtering
  var schema = { a: { nested: 1 }, __private: 2, keep: "x" };
  var collected = df.reduce(schema, function(promises, value, key) {
    if (key.indexOf && key.indexOf("__") === 0) {
      return promises;
    }
    if (value && typeof value === "object") {
      promises.push(key);
    }
    return promises;
  }, []);
  console.log("collected:" + JSON.stringify(collected));
  console.assert(collected.length === 1 && collected[0] === "a",
    "preloadRefs shape: __-prefixed keys must stay skipped, object values collected");

  console.log("functional.reduceObject sample OK");

});
