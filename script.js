// ------------------------------
// CONTACT FORM (WORKING VERSION)
// ------------------------------
const contactForm = document.getElementById("contactForm");
const contactSuccess = document.getElementById("contact-success");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Stops page reload

    // Show success message
    if (contactSuccess) {
      contactSuccess.classList.remove("hidden");
      contactSuccess.style.display = "block";
    }

    // Hide after 3 seconds
    setTimeout(() => {
      if (contactSuccess) contactSuccess.style.display = "none";
    }, 3000);

    contactForm.reset(); // Clear form fields
  });
}



// ------------------------------
// ENQUIRY FORM
// ------------------------------
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
  enquiryForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your enquiry has been submitted.");
    enquiryForm.reset();
  });
}



// ------------------------------
// PRODUCT SEARCH + LIST
// ------------------------------
const productList = [
  "Fresh Bread",
  "Brown Bread",
  "White Bread",
  "Local Vegetables",
  "Cabbage",
  "Potatoes",
  "Tomatoes",
  "Handmade Crafts",
  "Key Holders",
  "Wooden Bowls",
  "Cleaning Supplies",
  "Dishwashing Liquid",
  "Mops",
  "Buckets"
];

const productContainer = document.getElementById("dynamic-products");
const searchBar = document.getElementById("searchBar");

function displayProducts(items) {
  if (!productContainer) return;

  productContainer.innerHTML = "";

  if (items.length === 0) {
    productContainer.innerHTML = "<p>No products found.</p>";
    return;
  }

  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "product-item";
    div.textContent = item;
    productContainer.appendChild(div);
  });
}

// Load all products by default
if (productContainer) {
  displayProducts(productList);
}

// Search filter
if (searchBar) {
  searchBar.addEventListener("input", function () {
    const text = searchBar.value.toLowerCase();

    const result = productList.filter(p =>
      p.toLowerCase().includes(text)
    );

    displayProducts(result);
  });
}
