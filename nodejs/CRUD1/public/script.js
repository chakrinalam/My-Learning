loadUsers();

async function loadUsers() {
  const response = await fetch("/users");
  const users = await response.json();

  let html = "";

  users.forEach((user) => {
    html += `
            <div>
                ${user.id} -
                ${user.name} -
                ${user.age}

                <button onclick="deleteUser(${user.id})">
                    Delete
                </button>
            </div>
        `;
  });

  document.getElementById("users").innerHTML = html;
}

async function addUser() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;

  await fetch("/users", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      name,
      age,
    }),
  });

  loadUsers();
}

async function deleteUser(id) {
  await fetch(`/users/${id}`, {
    method: "DELETE",
  });

  loadUsers();
}
