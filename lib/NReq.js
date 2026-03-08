const http = require('http');
const https = require('https');

function convertStringtoJSON(data) {
    try {
        return JSON.parse(data);
    } catch (err) {
        return data;
    }
}

function request(method, protocol, host, port, path, payload = null) {
    const client = protocol === 'https' ? https : http;

    const options = {
        host,
        port,
        path,
        method,
        headers: {}
    };

    if (payload) {
        payload = JSON.stringify(payload);
        options.headers['Content-Type'] = 'application/json';
        options.headers['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = client.request(options, (resp) => {
        let respdata = '';
        resp.on('data', (chunk) => {
            respdata += chunk.toString();
        });
        resp.on('end', () => {
            console.log(convertStringtoJSON(respdata));
        });
    });

    req.on('error', (err) => {
        console.error('Request error:', err.message);
    });

    if (payload) {
        req.write(payload);
    }
    req.end();
}

module.exports = { request };