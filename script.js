const container = document.querySelector(".row");
const newOrderWindow = document.getElementById("bg");

async function load() {
  
  try {
    const response = await fetch("http://localhost:3000/orders");
    const orders = await response.json();

    orders.forEach((o) => {
      container.innerHTML += `
        <div class="col-sm-12 col-md-4 col-lg-3 p-2">
                <div class="card">
                    <div class="card-header">${o.name}</div>
                    <div class="card-body"><p>
                    ${o.product}</p>
                    <p>Határidő: ${o.deadline}</p></div>
                    <div class="card-footer">
                    <button class="btn" onclick="delOrder(${o.id})" ><i class="fa fa-eraser"></i></button>
                    </div>
                </div>
            </div>`;
    });
  } catch (error) {
    console.error("Hiba történt:", error);
  }
}

async function delOrder(id) {
  try {
    await fetch(`http://localhost:3000/orders/${id}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Nem sikerült hozzáadni az elemet:", error);
    throw error;
  }
  location.reload();
}

async function saveOrder() {
  const name = document.querySelector("#newOrder>.card-header>input");
  const product = document.querySelector(
    "#newOrder>.card-body>input:first-child",
  );
  const deadline = document.querySelector(
    "#newOrder>.card-body>input:last-child",
  );

  try {
    const response = await fetch("http://localhost:3000/orders/", {
      method: "POST",
      body: JSON.stringify({
        'name': name.value,
        'product': product.value,
        'deadline': deadline.value,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      }
    });
    const data = await response.json()
    if (!response.ok) {
          alert(data.message)
          throw new Error(`Hiba: ${response.status}`);
          return
        }
    
    console.log(response)
    newOrderWindow.style.display = "none"
    location.reload()
    
    
  } catch (error) {
    console.error("Nem sikerült hozzáadni az elemet:", error);
    throw error;
  }
  

}

function displayNewOrder()
{
  newOrderWindow.style.display = "block"
}
