import http from "http";

const userdata = [{
    id: 1,
    name: "deepika",
    email: "deepikavashishtha665@gmail.com"
}];

const server = http.createServer((req, res) => {
    // req = request
    // res = response

    const url = req.url;
    const method = req.method;

    if (url == "/msg" && method == "GET") {
        res.end("this is welcome message");
    }

    else if (url == "/sys" && method == "GET") {
        res.end("this is system information");
    }

    else if (url == "/data" && method == "GET") {
        res.statusCode = 201;
        res.end(JSON.stringify(userdata));
    }
});

server.listen(3005, () => {
    console.log("server is running on port number 3005");
});