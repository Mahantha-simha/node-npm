const fs = require("fs");

fs.writeFile("hello.txt","hello this is node", function(err){
    if(err) throw err;
    console.log("the file has been saved");
});

fs.readFile("hello.txt","utf8",function(err,data){
    if(err) throw err;
    console.log(data);
});