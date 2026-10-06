console.log("Web Academy!!");

async function removeProduct(id) {
    const response = await fetch(`http://localhost:4455/products/${id}`, {
        method: "DELETE"
    });
    window.navigation.reload()
}