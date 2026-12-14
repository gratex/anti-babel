// observed in init repo: json/_jsonRql/rql/operators.js rqlParams2Obj (function form)
// the string-lambda variant at operators.js:135 is intentionally NEVER matched
// run: < samples/dojo/functional.reduce.js src/dojo/functional.reduce.v01 | tee x.js; dnode x.js; rm x.js
// Generated/modified by AI Kilo Code 7.8.27-gratex-028, used model gti-litellm/mimo-2.6-flash
require(["dojox/lang/functional", "dojox/lang/functional/fold"], function(df) {

  var pairs = [["name", "n1"], ["value", "42"]];

  // v01 target: array + function callback + seed
  function rqlParams2Obj(arrayOfArrays) {
    return df.reduce(arrayOfArrays, function(obj, pair) {
      obj[pair[0]] = pair[1];
      return obj;
    }, {});
  }

  var result = rqlParams2Obj(pairs);
  console.log("result:" + JSON.stringify(result));
  console.assert(result.name === "n1", "rqlParams2Obj: name pair lost");
  console.assert(result.value === "42", "rqlParams2Obj: value pair lost");

  // v02 target: array + arrow callback + seed (df.lambda passes arrows through)
  var sum = df.reduce([1, 2, 3, 4], (acc, v) => acc + v, 0);
  console.log("sum:" + sum);
  console.assert(sum === 10, "arrow reduce: wrong sum " + sum);

  // seedless / string-lambda cases are out of scope - left as df.reduce on purpose
  var noSeed = df.reduce([5, 6], function(acc, v) { return acc + v; });
  console.log("noSeed:" + noSeed);
  console.assert(noSeed === 11, "seedless array reduce must keep working (unmatched by design)");

  console.log("functional.reduce sample OK");

});
