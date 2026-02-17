// ortak componentler
import { loadHeader } from "../components/header.js"
import { loadFooter } from "../components/footer.js"
// sayfaları 
import { loadHome } from "../js/home.js"
import { loadLogin } from "../js/login.js"
import { loadPricing } from "../js/pricing.js"
import { loadServices } from "../js/services.js"
import { loadBlog } from "../js/blog.js"

document.addEventListener("DOMContentLoaded", () => {

  const page = document.body.dataset.page

  // Ortak alanlar
  loadHeader()
  loadFooter()

  // Sayfa özel alan
  if (page === "home") loadHome()
  if (page === "login") loadLogin()
  if (page === "pricing") loadPricing()
  if (page === "blog") loadBlog()
  if (page === "services") loadServices()


})
