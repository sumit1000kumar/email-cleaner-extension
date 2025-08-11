document.addEventListener('DOMContentLoaded', () => {
  const authButton = document.getElementById("authButton");
  const statusDiv = document.getElementById("status");
  
  authButton.addEventListener("click", async () => {
    statusDiv.textContent = "Authenticating...";
    try {
      chrome.runtime.sendMessage({ type: "getToken" }, (response) => {
        if (response.success) {
          console.log("Authentication successful");
          statusDiv.textContent = "Authenticated successfully!";
          authButton.style.display = "none";
          // Enable other UI elements here
          document.getElementById("emailList").disabled = false;
          document.getElementById("deleteBtn").disabled = false;
        } else {
          console.error("Authentication failed:", response.error);
          statusDiv.textContent = "Authentication failed: " + response.error;
          // You might want to show a retry button here
        }
      });
    } catch (error) {
      console.error("Error during authentication:", error);
      statusDiv.textContent = "Authentication error: " + error.message;
    }
  });
});
