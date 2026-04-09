// Register Service Worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js')
    .then(() => console.log("Service Worker Registered"));
}

// Notification
function buy() {
  alert("Item Added to Cart!");

  if (Notification.permission === "granted") {
    new Notification("🛒 Purchase Alert", {
      body: "Product added successfully!"
    });
  } else {
    Notification.requestPermission();
  }
}