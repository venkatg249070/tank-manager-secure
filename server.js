const cds = require('@sap/cds');

/* Load UPS credentials */
if (process.env.VCAP_SERVICES) {

  const vcap = JSON.parse(process.env.VCAP_SERVICES);

  const ups = vcap['user-provided'];

  if (ups) {

    const creds = ups.find(
      s => s.name === 'tank-ds-credentials'
    )?.credentials;

    if (creds) {

      Object.assign(process.env, creds);

      console.log('[UPS] Datasphere credentials loaded');

    }

  }

}

/* CAP server */
module.exports = cds.server;