const { app, initializeDatabase } = require("../server/index");

let initializing;

module.exports = async function handler(req, res) {
  try {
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
