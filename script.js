/*
  BOOK HAVEN INTERACTIVITY

  Touchstone 3.1 scope:
  - Newsletter, cart-action, and contact-form alert messages.
  - Event listeners that respond to user actions.

  Touchstone 3.2 scope:
  - sessionStorage for the temporary shopping cart.
  - localStorage for submitted contact and custom-order information.

  Final Touchstone:
  - Combines the HTML, CSS, JavaScript, accessibility, responsive design,
    and web-storage requirements in one functional website.
*/

/* =========================================================
   1. WEB STORAGE KEYS — Touchstone 3.2
   Named constants prevent spelling differences across functions.
   ========================================================= */
const CART_KEY = "bookHavenCart";
const ORDER_KEY = "bookHavenCustomOrder";

/* Read the current cart from sessionStorage.
   If stored data is missing or damaged, safely return an empty cart. */
function readCart() {
  try {
    return JSON.parse(sessionStorage.getItem(CART_KEY) || "[]");
  } catch (error) {
    console.warn("The stored cart could not be read.", error);
    return [];
  }
}

/* Convert the cart array to JSON before saving it for this browser tab. */
function saveCart(items) {
  sessionStorage.setItem(CART_KEY, JSON.stringify(items));
}

/* Display every stored product inside the View Cart modal. */
function renderCart() {
  const list = document.querySelector("#cart-items");
  const emptyMessage = document.querySelector("#empty-cart-message");

  /* Other pages do not contain cart elements, so stop safely there. */
  if (!list || !emptyMessage) {
    return;
  }

  const items = readCart();
  list.replaceChildren();

  items.forEach((item) => {
    const entry = document.createElement("li");
    entry.textContent = item;
    list.appendChild(entry);
  });

  emptyMessage.hidden = items.length > 0;
}

/* Wait until the HTML is ready before connecting page controls. */
document.addEventListener("DOMContentLoaded", () => {
  /* =======================================================
     2. NEWSLETTER ALERT — Touchstone 3.1
     Every page contains one newsletter form in its footer.
     ======================================================= */
  document.querySelectorAll("footer form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      alert("Thank you for subscribing.");
      form.reset();
    });
  });

  /* =======================================================
     3. ADD TO CART — Touchstones 3.1 and 3.2
     3.1 supplies the alert; 3.2 saves the selected item.
     ======================================================= */
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const items = readCart();
      items.push(button.dataset.product);
      saveCart(items);
      alert("Item added to the cart.");
    });
  });

  /* Gallery-only cart controls. Null checks let this shared file run safely
     on the Home, About, and Tea pages too. */
  const modal = document.querySelector("#cart-modal");
  const viewCartButton = document.querySelector("#view-cart");
  const closeCartButton = document.querySelector("#close-cart");
  const clearCartButton = document.querySelector("#clear-cart");
  const processOrderButton = document.querySelector("#process-order");

  /* Touchstone 3.2: retrieve sessionStorage items and open the cart modal. */
  if (viewCartButton && modal) {
    viewCartButton.addEventListener("click", () => {
      renderCart();
      modal.hidden = false;
    });
  }

  /* Close the modal without changing stored products. */
  if (closeCartButton && modal) {
    closeCartButton.addEventListener("click", () => {
      modal.hidden = true;
    });
  }

  /* Touchstones 3.1/3.2: clear stored items and show the required alert. */
  if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
      sessionStorage.removeItem(CART_KEY);
      renderCart();
      alert("Cart cleared.");
    });
  }

  /* Touchstones 3.1/3.2: complete the order, clear the cart, and alert. */
  if (processOrderButton) {
    processOrderButton.addEventListener("click", () => {
      sessionStorage.removeItem(CART_KEY);
      renderCart();
      alert("Thank you for your order.");
    });
  }

  /* =======================================================
     4. CONTACT AND CUSTOM ORDER — Touchstones 3.1 and 3.2
     HTML required fields validate before this submit event.
     Valid customer information is stored as one JSON object.
     ======================================================= */
  const contactForm = document.querySelector("#contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const order = {
        name: contactForm.elements.name.value.trim(),
        email: contactForm.elements.email.value.trim(),
        phone: contactForm.elements.phone.value.trim(),
        address: contactForm.elements.address.value.trim(),
        message: contactForm.elements.message.value.trim(),
        customOrder: contactForm.elements["custom-order"].checked,
        submittedAt: new Date().toISOString()
      };

      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      alert("Thank you for your message.");
      contactForm.reset();
    });
  }
});

