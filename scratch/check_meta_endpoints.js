const axios = require('axios');

async function checkEndpoints() {
    const base = 'https://ecommercepro.onrender.com/api/v1';
    const endpoints = ['/categories', '/brands', '/subcategories'];

    for (const ep of endpoints) {
        try {
            const res = await axios.get(base + ep);
            console.log(`Endpoint ${ep} exists! Found ${res.data.data ? (res.data.data.length || Object.keys(res.data.data).length) : 'raw data'}`);
            console.log(`Sample ${ep}:`, JSON.stringify(res.data.data ? (res.data.data[0] || res.data.data) : res.data, null, 2).substring(0, 200));
        } catch (e) {
            console.log(`Endpoint ${ep} FAILED: ${e.message}`);
        }
    }
}

checkEndpoints();
