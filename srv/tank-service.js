const cds = require('@sap/cds');
const hana = require('@sap/hana-client');

module.exports = cds.service.impl(async function () {

  const { Tanks } = this.entities;

  this.on('READ', Tanks, async (req) => {

    let conn;

    try {

      conn = getConnection();

      const sql = `
        SELECT
          "TANK_ID",
          "LATITUDE",
          "LONGITUDE",
          "INSPECTIONDATE",
          "SIZE",
          "MEASURETECHNIQUE",
          "MAX_CAPACITY",
          "UOM"
        FROM "${process.env.DS_SPACE}"."${process.env.DS_TABLE}"
      `;

      return await exec(conn, sql);

    } catch (err) {

      console.error('[READ ERROR]', err);

      req.reject(500, 'Read failed');

    } finally {

      if (conn) conn.disconnect();

    }

  });

});

/* ---------------- CONNECTION ---------------- */

function getConnection() {

  const conn = hana.createConnection();

  conn.connect({
    serverNode: `${process.env.DS_HOST}:${process.env.DS_PORT}`,
    uid: process.env.DS_USER,
    pwd: process.env.DS_PASSWORD,
    encrypt: true,
    sslValidateCertificate: true
  });

  return conn;
}

/* ---------------- EXEC SQL ---------------- */

function exec(conn, sql) {

  return new Promise((resolve, reject) => {

    conn.exec(sql, (err, rows) => {

      if (err) reject(err);
      else resolve(rows);

    });

  });

}