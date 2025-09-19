
async function checkOrder() {
  const orderId = document.getElementById("orderId").value.trim().toLowerCase();
  const statusDiv = document.getElementById("orderStatus");

  try {
    // Replace with your published Google Sheet CSV link
    const response = await fetch("YOUR_GOOGLE_SHEET_CSV_URL_HERE");
    const csvText = await response.text();

    const rows = csvText.split("\n").map(r => r.split(","));
    const orderData = rows.slice(1).map(r => {
      return { orderId: r[0].trim().toLowerCase(), status: r[1] ? r[1].trim() : "" };
    });

    const matchingOrders = orderData.filter(o => o.orderId.includes(orderId));

    if (matchingOrders.length > 0) {
      const grouped = {};
      matchingOrders.forEach(o => {
        if (!grouped[o.orderId]) grouped[o.orderId] = [];
        grouped[o.orderId].push(o.status);
      });

      statusDiv.innerHTML = "";
      for (const [id, statuses] of Object.entries(grouped)) {
        let historyHTML = statuses.reverse().map(s => `<li>${s}</li>`).join("");
        statusDiv.innerHTML += `
          <div class="order-history">
            <h3>Status for ${id.toUpperCase()}</h3>
            <ul>${historyHTML}</ul>
          </div>
        `;
      }
    } else {
      statusDiv.innerHTML = `<p style="color:red;">Order not found. Please check your ID or contact support.</p>`;
    }
  } catch (error) {
    statusDiv.innerHTML = `<p style="color:red;">Error fetching order data.</p>`;
  }
}
