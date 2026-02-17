const loadHeader = () => {
  const header = document.getElementById("header");

  header.innerHTML = `
   <nav style="display:flex; gap:20px; justify-content:space-around; padding:15px;">
      <a href="../pages/home.html">Home</a>
      <a href="../pages/login.html">Login</a>
      <a href="../pages/pricing.html">Pricing</a>
      <a href="../pages/blog.html">Blog</a>
      <a href="../pages/services.html">Services</a>
    </nav>
  `;
};

export { loadHeader };
