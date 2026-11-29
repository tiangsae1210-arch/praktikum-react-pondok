const { app, initializeDatabase } = require("../server/index");

let initializing;

module.exports = async function handler(req, res) {
  try {
    const requestUrl = new URL(req.url, "http://localhost");
    const apiPath = requestUrl.searchParams.get("__api_path");
    if (apiPath !== null) {
      requestUrl.searchParams.delete("__api_path");
      requestUrl.pathname = `/api/${apiPath.replace(/^\/+/, "")}`.replace(/\/+$/, "") || "/api";
      req.url = `${requestUrl.pathname}${requestUrl.search}`;
    }
    if (!initializing) initializing = initializeDatabase();
    await initializing;
    return app(req, res);
  } catch (error) {
    console.error("Gagal menginisialisasi backend:", error);
    return res.status(500).json({
      message: "Server backend tidak dapat diinisialisasi. Periksa environment variable dan log Vercel.",
    });
  }
};
