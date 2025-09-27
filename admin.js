// Handle Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    // Perform logout logic here, for example:
    // Clear the user session or token
    localStorage.removeItem('token');
    window.location.href = 'index.html'; // Redirect to home or login page
});

// Update Game Information
document.getElementById("updateGameForm").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const gameTitle = document.getElementById("gameTitle").value;
    const gameDesc = document.getElementById("gameDesc").value;
    const gameStatus = document.getElementById("gameStatus").value;
    
    // Simulate an API call to update the game info
    fetch('http://localhost:3306/updateGame', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title: gameTitle, description: gameDesc, status: gameStatus })
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message); // Show success/failure message
    })
    .catch(error => {
        console.error('Error:', error);
        alert("Something went wrong while updating the game.");
    });
});

document.addEventListener("DOMContentLoaded", function() {
    // Fetch user data from the backend
    fetch('http://localhost:3000/getUsers')
        .then(response => response.json())
        .then(data => {
            const userTable = document.getElementById("userTable").getElementsByTagName("tbody")[0];
            data.users.forEach(user => {
                const row = userTable.insertRow();
                row.innerHTML = `
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.id}</td>
                    <td>${user.balance}</td>
                    <td><button>Edit</button> <button>Delete</button></td>
                `;
            });
        })
        .catch(error => {
            console.error('Error fetching user data:', error);
            alert("Error fetching user data.");
        });
});
