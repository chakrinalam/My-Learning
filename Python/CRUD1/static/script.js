const apiUrl = "/users";

loadUsers();

document.getElementById("saveBtn").addEventListener("click", saveUser);

async function loadUsers() {
  const response = await fetch(apiUrl);

  const users = await response.json();

  let rows = "";

  users.forEach((user) => {
    rows += `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.age}</td>

                <td>

                    <button
                        class="edit-btn"
                        onclick="editUser(
                            ${user.id},
                            '${user.name}',
                            ${user.age}
                        )">

                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteUser(${user.id})">

                        Delete
                    </button>

                </td>
            </tr>
        `;
  });

  document.getElementById("userTable").innerHTML = rows;
}

async function saveUser() {
  const id = document.getElementById("userId").value;

  const name = document.getElementById("name").value;

  const age = document.getElementById("age").value;

  const data = {
    name: name,
    age: parseInt(age),
  };

  if (id === "") {
    await fetch(apiUrl, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });
  } else {
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(data),
    });
  }

  clearForm();

  loadUsers();
}

function editUser(id, name, age) {
  document.getElementById("userId").value = id;

  document.getElementById("name").value = name;

  document.getElementById("age").value = age;

  document.getElementById("saveBtn").innerText = "Update User";
}

async function deleteUser(id) {
  if (!confirm("Delete this user?")) {
    return;
  }

  await fetch(`${apiUrl}/${id}`, {
    method: "DELETE",
  });

  loadUsers();
}

function clearForm() {
  document.getElementById("userId").value = "";

  document.getElementById("name").value = "";

  document.getElementById("age").value = "";

  document.getElementById("saveBtn").innerText = "Add User";
}
