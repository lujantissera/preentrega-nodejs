const BASE_URL = "https://fakestoreapi.com";
const args = process.argv.slice(2);
const [method, endpoint, ...productData] = args;
const [title, price, category] = productData;
const [resource, id] = endpoint.split('/');

if (method === "GET") {
    // consultar productos
    const response = await fetch (`${BASE_URL}/${endpoint}`);
    const data = await response.json();
    id ? console.log(`Producto ${id}:`, data) : console.log("Todos los productos:", data); 
} else if (method === "POST") {
  // crear producto
  const response = await fetch(`${BASE_URL}/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, price, category})
  });
  const data = await response.json();
  console.log(data);
} else if (method === "DELETE") {
  // eliminar producto
  const response = await fetch (`${BASE_URL}/${endpoint}`, {
    method: "DELETE"
  });
  const data = await response.json();
  console.log(data);

}