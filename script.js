const btn = document.getElementById("loadBtn");

btn.addEventListener("click", () => {
  PromiseAPI1()
    .then((res1) => {
      if (res1) return PromiseAPI2();
    })
    .then((res2) => {
      if (res2) return PromiseAPI3();
    })
    .catch((err) => console.log(err));
});


// ---------------- API 1 ----------------
function PromiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayPosts(data.posts);
          resolve(true);
        })
        .catch(err => reject(err));
    }, 1000);
  });
}


// ---------------- API 2 ----------------
function PromiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/products")
        .then(res => res.json())
        .then(data => {
          displayProducts(data.products);
          resolve(true);
        })
        .catch(err => reject(err));
    }, 2000);
  });
}


// ---------------- API 3 ----------------
function PromiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/todos")
        .then(res => res.json())
        .then(data => {
          displayTodos(data.todos);
          resolve(true);
        })
        .catch(err => reject(err));
    }, 3000);
  });
}


// ---------------- DISPLAY FUNCTIONS ----------------

// POSTS
function displayPosts(posts) {
  const table = document.getElementById("postsTable");
  table.innerHTML = "<tr><th>ID</th><th>Title</th></tr>";

  posts.slice(0, 5).forEach(post => {
    table.innerHTML += `
      <tr>
        <td>${post.id}</td>
        <td>${post.title}</td>
      </tr>
    `;
  });
}


// PRODUCTS
function displayProducts(products) {
  const table = document.getElementById("productsTable");
  table.innerHTML = "<tr><th>ID</th><th>Name</th></tr>";

  products.slice(0, 5).forEach(product => {
    table.innerHTML += `
      <tr>
        <td>${product.id}</td>
        <td>${product.title}</td>
      </tr>
    `;
  });
}


// TODOS
function displayTodos(todos) {
  const table = document.getElementById("todosTable");
  table.innerHTML = "<tr><th>ID</th><th>Task</th></tr>";

  todos.slice(0, 5).forEach(todo => {
    table.innerHTML += `
      <tr>
        <td>${todo.id}</td>
        <td>${todo.todo}</td>
      </tr>
    `;
  });
}