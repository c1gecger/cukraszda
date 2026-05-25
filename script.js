const container = document.querySelector(".row");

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
  await fetch(`http://localhost:3000/orders/${id}`, {
    method: "DELETE",
  });
  location.reload();
}

load();
