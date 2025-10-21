const mysql = require('mysql2/promise');
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'ibinabo31*2#',
    database: 'user',
    connectionLimit: 10,
    queueLimit: 0
});


async function initializeDb() {
    try{
       const connection = await pool.getConnection();
       
       await connection.execute(
        `CREATE TABLE IF NOT EXISTS users(
         id INT AUTO_INCREMENT PRIMARY KEY,
         username VARCHAR(255) NOT NULL UNIQUE,
         email VARCHAR(255) NOT NULL UNIQUE,
         password VARCHAR(255) NOT NULL,
         town VARCHAR(255) NOT NULL,
         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        
        )`);

       connection.release();
       console.log('Database initialization successful')
    } catch (error){
        console.log('error initializing Database:', error)
    } 
}

module.exports = {pool, initializeDb};