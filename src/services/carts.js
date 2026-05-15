// quais ações meu carrinho pode fazer

// Casos de uso
// Adicionar item no carrinho
async function addItem(userCart, item){
    userCart.push(item);
}

// Deletar item do carrinho
async function deleteItem(userCart, name){
    const index = userCart.findIndex((item)=> item.name === name);

    if(index !== -1){
        userCart.splice(index, 1);
    }
}

// Remover um item  Diminui um item
async function removeItem(userCart, item){

    console.log("Item encontrado no index: ");
    const indexFound = userCart.findIndex((p) => p.name === item.name);
    console.log(indexFound);

    if(indexFound == -1){
        console.log("Item nao encontrado");
        return;
    }

    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    }

    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound,1);
        return;
    }
}

async function displayCart(userCart){
    console.log("\nShopee cart list:");
    userCart.forEach((item,index) => {
        console.log(`${index + 1}. ${item.name} - R$ ${item.price} | ${item.quantity}x | Subtotal = ${item.subtotal()}`);
    });
}

// Calcular o total
async function calculateTotal(userCart){
   console.log("\nShopee cart total is:");
   const result = userCart.reduce((total,item)=> total + item.subtotal(),0);
   console.log(`Total: ${result}`);
}

export{
    addItem,
    deleteItem,
    removeItem,
    calculateTotal,
    displayCart,
}