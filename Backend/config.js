require('dotenv').config();

var config = {}

config.puerto = process.env.PORT || 3000
config.bd = process.env.DB_NAME || 'OdontoHM'

config.origin =[
    "http://localhost:51547",
    "http://localhost:3000",
    "http://localhost:4200"
]

// URL del frontend desplegado (sin barra final y sin ruta), por ejemplo https://mi-app.onrender.com

if (process.env.FRONTEND_URL) {
    config.origin.push(process.env.FRONTEND_URL)
}

// config.palabraClave=""
config.palabraClave = process.env.SESSION_SECRET
config.maxage = 60000 * 5
config.nombrecookie="Ibero"

// config.passgmail = ''
// config.usergmail = '' 
config.usergmail = process.env.GMAIL_USER
config.passgmail = process.env.GMAIL_PASS

if (!process.env.GMAIL_USER) console.warn("Falta la variable GMAIL_USER");

// config.passsha256 = ""
config.passsha256 = process.env.SHA256_SALT

module.exports.config = config;