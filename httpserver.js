import http from "http";
const server=http.createServer((req, res) => {
    //req = request
    //res = response
    const url =req.url;
    const method =req>method;
    if (url=="/msg"&& method=="GET"){
        res.end("this is welcome message");
    }
    else if (url=="/sys"&& method=="GET"){
        res.end("this is system information");
    }

    
});
server.listen(3000, () => {
    console.log ("server is running on port number 3000");
});