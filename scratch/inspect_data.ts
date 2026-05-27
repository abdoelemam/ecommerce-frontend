import axios from 'axios';

async function testFetch() {
    try {
        const response = await axios.get('https://ecommercepro.onrender.com/api/v1/products');
        console.log('Products Sample:', JSON.stringify(response.data.data.products[0], null, 2));
        
        // Check for other potential endpoints
        const cats = await axios.get('https://ecommercepro.onrender.com/api/v1/categories').catch(() => null);
        console.log('Categories Endpoint exists:', !!cats);
        
        const brands = await axios.get('https://ecommercepro.onrender.com/api/v1/brands').catch(() => null);
        console.log('Brands Endpoint exists:', !!brands);
        
    } catch (e) {
        console.error('Error fetching data');
    }
}

testFetch();
