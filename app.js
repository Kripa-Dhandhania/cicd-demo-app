
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
        <html>
            <head>
                <title>CI/CD Demo</title>
            </head>
            <body style="font-family: Arial; text-align: center; padding: 80px;">
                <h1>Welcome to My CI/CD Demo!</h1>
                <h2>Application Deployed Successfully</h2>
                <p>Built using Node.js, Jenkins and GitHub Actions.</p>
                <p>Automated Build | Automated Testing | Automated Deployment</p>
            </body>
        </html>
    `);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = server;
