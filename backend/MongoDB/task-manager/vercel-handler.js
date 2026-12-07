const app = require("./server");

module.exports = (req, res) => {
    const url = req.url || "/";
    const path = url.replace(/^\/api(?=\/|$)/, "");
    req.url = path || "/";
    app(req, res);
};
