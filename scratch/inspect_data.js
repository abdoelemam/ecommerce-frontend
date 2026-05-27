const axios = require('axios');

async function testFetch() {
    try {
        const response = await axios.get('https://ecommercepro.onrender.com/api/v1/products');
        console.log('Full structure keys:', Object.keys(response.data));
        if (response.data.data) console.log('Data keys:', Object.keys(response.data.data));
        
        // Log the first item if possible
        const list = response.data.data.products || response.data.data || [];
        console.log('First Item:', JSON.stringify(list[0], null, 2));
        
    } catch (e) {
        console.error('Error fetching data', e.message);
    }
}

testFetch();
