/* =========================================================
                  THE ROOTED ROBIN
                  WEBSITE JAVASCRIPT

   This file controls the interactive features used throughout
   The Rooted Robin website.

   Website designed and developed by BK Crafted Digital.
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* =========================================================
                    MOBILE NAVIGATION MENU

     Opens and closes the navigation menu on mobile devices.
  ========================================================= */

  const menuButton = document.querySelector(".menu-button");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {

    menuButton.addEventListener("click", function () {

      const isOpen = navigation.classList.toggle("open");

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {

      link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuButton.setAttribute("aria-expanded", "false");

      });

    });

  }

  /* =========================================================
                    AUTOMATIC COPYRIGHT YEAR

     Automatically updates the copyright year in the footer.
     Works with every element containing the data-year attribute.
  ========================================================= */

  const yearItems = document.querySelectorAll("[data-year]");
  const currentYear = new Date().getFullYear();

  yearItems.forEach(function (item) {

    item.textContent = currentYear;

  });

  /* =========================================================
                    SCROLL REVEAL ANIMATION

     Reveals website content as visitors scroll down each page.
  ========================================================= */

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

      function (entries) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

          }

        });

      },

      {
        threshold: 0.12,
      }

    );

    revealItems.forEach(function (item) {

      revealObserver.observe(item);

    });

  } else {

    revealItems.forEach(function (item) {

      item.classList.add("visible");

    });

  }

  /* =========================================================
                    PRODUCT SEARCH AND FILTERS

     Locates the search box, category filter, price filter,
     product cards, and product sections on the Products page.
  ========================================================= */

  const productSearch = document.querySelector("#product-search");

  const sectionFilter = document.querySelector("#section-filter");

  const priceFilter = document.querySelector("#price-filter");

  const productCards = document.querySelectorAll(
    ".product-card[data-category][data-price]"
  );

  const productSections = document.querySelectorAll(
    ".product-section"
  );

  const noProductsMessage = document.querySelector(
    "#no-products-message"
  );

  /* =========================================================
                    PRODUCT PRICE FILTER

     Determines whether a product matches the selected
     price range.
  ========================================================= */

  function matchesPrice(price, selectedPrice) {

    if (selectedPrice === "under-10") {

      return price < 10;

    }

    if (selectedPrice === "10-20") {

      return price >= 10 && price < 20;

    }

    if (selectedPrice === "20-30") {

      return price >= 20 && price < 30;

    }

    if (selectedPrice === "30-plus") {

      return price >= 30;

    }

    return true;

  }

  /* =========================================================
                    FILTER PRODUCTS

     Displays products that match the visitor's search,
     selected category, and selected price range.
  ========================================================= */

  function filterProducts() {

    const searchTerm = productSearch
      ? productSearch.value.trim().toLowerCase()
      : "";

    const selectedSection = sectionFilter
      ? sectionFilter.value
      : "all";

    const selectedPrice = priceFilter
      ? priceFilter.value
      : "all";

    let visibleProductCount = 0;

    /* =========================================================
                    CHECK EACH PRODUCT CARD
    ========================================================= */

    productCards.forEach(function (card) {

      const productCategory = card.dataset.category || "";

      const productPrice = parseFloat(
        card.dataset.price || "0"
      );

      const searchableText = (

        (card.dataset.name || "") +
        " " +
        productCategory +
        " " +
        card.textContent

      ).toLowerCase();

      /* Check search terms */

      const matchesSearch =
        searchableText.includes(searchTerm);

      /* Check selected product category */

      const matchesSection =

        selectedSection === "all" ||
        productCategory === selectedSection;

      /* Check selected price */

      const matchesSelectedPrice = matchesPrice(

        productPrice,
        selectedPrice

      );

      /* Determine whether product should be displayed */

      const shouldShow =

        matchesSearch &&
        matchesSection &&
        matchesSelectedPrice;

      card.hidden = !shouldShow;

      if (shouldShow) {

        visibleProductCount++;

      }

    });

    /* =========================================================
                    HIDE EMPTY PRODUCT SECTIONS

       Hides an entire product category when none of its
       products match the selected filters.
    ========================================================= */

    productSections.forEach(function (section) {

      const sectionCards = section.querySelectorAll(
        ".product-card[data-category][data-price]"
      );

      let visibleCardsInSection = 0;

      sectionCards.forEach(function (card) {

        if (!card.hidden) {

          visibleCardsInSection++;

        }

      });

      section.hidden = visibleCardsInSection === 0;

    });

    /* =========================================================
                    NO PRODUCTS FOUND MESSAGE
    ========================================================= */

    if (noProductsMessage) {

      noProductsMessage.hidden =
        visibleProductCount !== 0;

    }

  }

  /* =========================================================
                    PRODUCT SEARCH BOX

     Runs the product filter whenever the visitor types
     into the search box.
  ========================================================= */

  if (productSearch) {

    productSearch.addEventListener(
      "input",
      filterProducts
    );

  }

  /* =========================================================
                    PRODUCT SECTION FILTER
  ========================================================= */

  if (sectionFilter) {

    sectionFilter.addEventListener(
      "change",
      filterProducts
    );

  }

  /* =========================================================
                    PRODUCT PRICE FILTER
  ========================================================= */

  if (priceFilter) {

    priceFilter.addEventListener(
      "change",
      filterProducts
    );

  }

  /* =========================================================
                    LOAD PRODUCT FILTERS

     Initializes the product filters when the Products
     page first loads.
  ========================================================= */

  if (productSearch || sectionFilter || priceFilter) {

    filterProducts();

  }

  /* =========================================================
                    PRODUCT IMAGE GALLERIES

     Allows visitors to click product thumbnails and
     display the selected image as the main product image.
  ========================================================= */

  const productGalleries = document.querySelectorAll(
    ".product-gallery"
  );

  productGalleries.forEach(function (gallery) {

    const mainImage = gallery.querySelector(
      ".main-product-image"
    );

    const thumbnails = gallery.querySelectorAll(
      ".product-thumbnail"
    );

    /* =========================================================
                    PRODUCT THUMBNAIL IMAGES
    ========================================================= */

    thumbnails.forEach(function (thumbnail) {

      thumbnail.addEventListener("click", function () {

        const newImage = thumbnail.dataset.image;

        /* Update main product image */

        if (mainImage && newImage) {

          mainImage.src = newImage;

          const thumbnailImage = thumbnail.querySelector(
            "img"
          );

          /* Update image accessibility text */

          if (thumbnailImage && thumbnailImage.alt) {

            mainImage.alt = thumbnailImage.alt;

          }

        }

        /* Remove active styling from previous thumbnails */

        thumbnails.forEach(function (item) {

          item.classList.remove("active");

        });

        /* Highlight the selected thumbnail */

        thumbnail.classList.add("active");

      });

    });

  });

  /* =========================================================
                    COMMISSION REQUEST FORM

     Collects information from the Contact page form and
     creates an email in the visitor's default email app.
  ========================================================= */

  const commissionForm = document.querySelector(
    "#commission-form"
  );

  if (commissionForm) {

    commissionForm.addEventListener(
      "submit",
      function (event) {

        event.preventDefault();

        /* =========================================================
                    GET FORM INFORMATION
        ========================================================= */

        const formData = new FormData(commissionForm);

        const customerName = formData.get("name");

        const contactInformation = formData.get("contact");

        const requestType = formData.get("requestType");

        const desiredDate = formData.get("date");

        const rateRange = formData.get("rate");

        const projectDescription = formData.get(
          "description"
        );

        /* =========================================================
                    CREATE EMAIL SUBJECT
        ========================================================= */

        const emailSubject =

          "Commission request from " + customerName;

        /* =========================================================
                    CREATE EMAIL MESSAGE
        ========================================================= */

        const emailBody = [

          "Name: " + customerName,

          "Contact information: " + contactInformation,

          "Request type: " + requestType,

          "Date desired: " +
            (desiredDate || "Flexible"),

          "Budget / rate range: " +
            (rateRange || "Not specified"),

          "",

          "Project description:",

          projectDescription,

        ].join("\n");

        /* =========================================================
                    ROOTED ROBIN EMAIL ADDRESS

           Commission requests are sent to The Rooted Robin,
           not BK Crafted Digital.
        ========================================================= */

        const emailAddress = "contactmiha@proton.me";

        /* =========================================================
                    CREATE EMAIL LINK
        ========================================================= */

        const emailLink =

          "mailto:" +

          emailAddress +

          "?subject=" +

          encodeURIComponent(emailSubject) +

          "&body=" +

          encodeURIComponent(emailBody);

        /* =========================================================
                    OPEN CUSTOMER EMAIL APP
        ========================================================= */

        window.location.href = emailLink;

        /* =========================================================
                    FORM CONFIRMATION MESSAGE
        ========================================================= */

        const formMessage = document.querySelector(
          ".form-message"
        );

        if (formMessage) {

          formMessage.textContent =

            "Your email app should open with your request. " +

            "Please review the message and press Send.";

        }

      }
    );

  }

});
