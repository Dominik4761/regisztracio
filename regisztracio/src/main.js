import "./style.css";

document.querySelector("#app").innerHTML = `
  <div class="container py-5">
    <div class="row justify-content-center">
      <div class="col-12 col-md-8 col-lg-6">
        <h1 class="mb-4">Regisztráció</h1>

        <form id="registerForm" class="card card-body shadow-sm">
          <div class="mb-3">="form-label">Név</label>
            <input type="text" class="form-control" id="name" name="name" required />
          </div>
            <label for="name" class

          <div class="mb-3">
            <label for="email" class="form-label">Email</label>
            <input type="email" class="form-control" id="email" name="email" required />
          </div>

          <div class="mb-3">
            <label for="password" class="form-label">Jelszó</label>
            <input type="password" class="form-control" id="password" name="password" required />
          </div>

          <button type="submit" class="btn btn-primary w-100">
            Regisztráció
          </button>
        </form>

        <p id="successMessage" class="alert alert-success mt-3 d-none" role="alert">
          Sikeres regisztráció
        </p>
      </div>
    </div>
  </div>

  <footer class="border-top py-3 mt-5">
    <div class="container text-center small text-muted">
      Készítette: Dóczi Dominik
    </div>
  </footer>
`;


const form = document.getElementById("registerForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  form.reset(); 
  successMessage.classList.remove("d-none");
});
