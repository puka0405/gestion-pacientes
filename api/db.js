const sql = require('mssql');

const config = {
  server: 'DESKTOP-FLOGRLU\\SQLEXPRESS',
  database: 'pacientes_db',
  options: {
    encrypt: false,
    trustServerCertificate: true
  },
  authentication: {
    type: 'ntlm',
    options: {
      domain: '',
      userName: 'Ana Paula', // tu usuario de Windows
      password: '' // normalmente vacío
    }
  }
};

sql.connect(config)
  .then(() => console.log('Conectado a SQL Server 🚀'))
  .catch(err => console.error('Error:', err));

module.exports = sql;