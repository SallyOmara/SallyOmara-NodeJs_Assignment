/*============= Assignment 3 =============*/
/*============= Part1: Core Modules =============*/

const fs = require("fs");

/*============= Question 1 =============*/

// function logChunks(filePath) {
//   let readableStream = fs.createReadStream(filePath, { highWaterMark: 16 });
//   readableStream.on("data", (chunk) => {
//     console.log("Question 1 Result: ", chunk.toString());
//   });
//   readableStream.on("end", () => {
//     console.log("Finished");
//   });
// }
// logChunks("./big.txt");

/*============= Question 2 =============*/

// function readAndWrite(sourcePath, destPath) {
//   let readableStream = fs.createReadStream(sourcePath);
//   let writableStream = fs.createWriteStream(destPath);
//   readableStream.pipe(writableStream);
//   writableStream.on("finish", () => {
//     console.log("Question 2 Result: File copied using streams");
//   });
// }
// readAndWrite("./source.txt", "./dest.txt");

/*============= Question 3 =============*/

// const zlib = require("zlib");
// function compressFile(sourcePath, destPath) {
//   let readableStream = fs.createReadStream(sourcePath);
//   let writableStream = fs.createWriteStream(destPath);
//   let gzip = zlib.createGzip();
//   readableStream.pipe(gzip).pipe(writableStream);
//   writableStream.on("finish", () => {
//     console.log("Question 3 Result: File compressed successfully");
//   });
// }
// compressFile("./data.txt", "./data.txt.gz");

/*=======================================*/
