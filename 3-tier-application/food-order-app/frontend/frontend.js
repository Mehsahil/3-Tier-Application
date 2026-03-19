async function submitOrder(){

const name = document.getElementById("name").value;
const price = document.getElementById("price").value;
const quantity = document.getElementById("quantity").value;

const res = await fetch("http://localhost:5000/order",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body: JSON.stringify({
name,
price,
quantity
})
});

const data = await res.json();

document.getElementById("message").innerText = data.message;

}
