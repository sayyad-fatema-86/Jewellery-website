
$(document).ready(function () {

    // PRODUCT DETAILS

    const products = [
        {
            id: 1,
            name: "Golden Necklace",
            category: "Necklace",
            price: 17500,
            image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiI8CkToEl9mLCilxxY1455Q_4onZ8ZRKHCJQn65_e8g&s=10"
        },
        {
            id: 2,
            name: "Gold Earring",
            category: "Earrings",
            price: 20000,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAMyNPMO7Ivr96CxRlMoWg8Wj45mL84xcuRj84JGyAAg&s"
        },
        {
            id: 3,
            name: "Gold Rings",
            category: "Rings",
            price: 15000,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvJj26BFrXXHTEreWhGOG_eLUEccDUV6RKEBQMdVz_hg&s=10"
        },
        {
            id: 4,
            name: "Golden Bangles",
            category: "Bangles",
            price: 30000,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbRlXI9Wb_bXvxcnTceTwfGDYcQFiZi_ULTGxgNgKmBQ&s=10"
        },
        {
            id: 5,
            name: "Pearl Necklace",
            category: "Necklace",
            price: 2599,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVg0JNPZ8HSlQJoSJNloJfDnTLf6XmAMvR_AnuODY4-w&s=10"
        },
        {
            id: 6,
            name: "Stylish Bracelet",
            category: "Bracelet",
            price: 2999,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9rZpXWBQNZ5HtQv5ZRVOjkmrGR0pCfoESzBGNkTx3bg&s=10"
        },
        {
            id: 7,
            name: " Pendant",
            category: "Necklace",
            price: 3000,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWZfdUvt-rgPJpneU7cP5kHZWPbuF0QHUHe2h4JOz06w&s=10"
        },
        {
            id: 8,
            name: " Nose Ring ",
            category: "Nose Ring",
            price: 5000,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkLplXgU3050o176uiAvYl63P60hs0TngooGFhjHQO8g&s=10"
        },
          {
            id: 9,
             name: "Gold Rings",
            category: "Rings",
            price: 6500,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQ1mcyG-qfb4HIyy6JqyWLzuhnDRgd9komLT7y-S2O5A&s=10"
        },
         {
            id: 10,
name: "Golden Bangles",
            category: "Bangles",
            price: 15500,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7XttImBwJoIACMLVNU3cR9aw-sDBKeXY9tMyq0q2i8g&s=10"
        },
         {
            id: 11,
            name: " silver Ring ",
            category: " Ring",
            price: 5500,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTPT2Jl4RETLX07lTKa21Jq_TEYOBMuZKSd3ZgTKKE-w&s=10"
        },
         {
            id: 12,
            name: "Gold Earring",
            category: "Earrings",
            price: 12500,
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqOqspW1AYg_9ZiAg02skN5-nO3J75Api7RPnk3KaCnA&s=10"
        }
    ];

    let cart = [];
    let wishlist = [];

    // DISPLAY PRODUCTS

    function displayProducts(list) {

        $("#productList").empty();

        if (list.length === 0) {
            $("#noProducts").prop("hidden", false);
            return;
        }

        $("#noProducts").prop("hidden", true);

        list.forEach(function (product) {

            let card = `
            <div class="col-md-4 col-sm-6 mb-4">
                <div class="product-card">

                    <div class="product-image-wrap">

                        <img src="${product.image}"
                            alt="${product.name}"
                            class="product-image">

                        <button class="wish-btn ${wishlist.includes(product.id) ? "selected" : ""}"
                            data-id="${product.id}">
                            ♡
                        </button>

                    </div>

                    <div class="product-info">

                        <h5>${product.name}</h5>

                        <p class="product-category">
                            ${product.category}
                        </p>

                        <p class="product-price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </p>

                        <button class="add-cart" data-id="${product.id}">
                            Add To Cart
                        </button>

                    </div>
                </div>
            </div>`;

            $("#productList").append(card);

        });
    }

    // ADD TO CART

    $(document).on("click", ".add-cart", function () {

        let id = Number($(this).attr("data-id"));

        let product = products.find(item => item.id === id);

        let existing = cart.find(item => item.id === id);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }

        updateCart();

        showToast(product.name + " Added To Cart!");

    });

    // UPDATE CART

    function updateCart() {

        $("#cartItem").empty();

        let total = 0;
        let count = 0;

        if (cart.length === 0) {
            $("#cartItem").html("<p>Your Cart Is Empty</p>");
        }

        cart.forEach(function (item) {

            total += item.price * item.quantity;
            count += item.quantity;

            let cartProduct = `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div>

                    <h6>${item.name}</h6>

                    <p>
                        ₹${item.price.toLocaleString("en-IN")}
                        × ${item.quantity}
                    </p>

                    <button class="remove-cart" data-id="${item.id}">
                        Remove
                    </button>

                </div>

            </div>`;

            $("#cartItem").append(cartProduct);

        });

        $("#cartCount").text(count);

        $("#totalPrice").text(
            "₹" + total.toLocaleString("en-IN")
        );

    }

    // REMOVE FROM CART

    $(document).on("click", ".remove-cart", function () {

        let id = Number($(this).attr("data-id"));

        cart = cart.filter(item => item.id !== id);

        updateCart();

    });

    // SEARCH

    $("#search").on("input", function () {

        let searchValue = $(this).val().toLowerCase();

        let filteredProducts = products.filter(function (product) {

            return (
                product.name.toLowerCase().includes(searchValue) ||
                product.category.toLowerCase().includes(searchValue)
            );

        });

        displayProducts(filteredProducts);

    });

    // FILTER BUTTONS

    $(".filter-btn").click(function () {

        let category = $(this).data("filter");

        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        let filtered;

        if (category === "All") {
            filtered = products;
        } else {
            filtered = products.filter(function (product) {
                return product.category.toLowerCase() ===
                    category.toLowerCase();
            });
        }

        displayProducts(filtered);

    });

    // CATEGORY TILES

    $(".category-tile").click(function () {

        let category = $(this).data("category");

        let filtered = products.filter(function (product) {
            return product.category.toLowerCase() ===
                category.toLowerCase();
        });

        $(".filter-btn").removeClass("active");

        displayProducts(filtered);

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

    // WISHLIST

    $(document).on("click", ".wish-btn", function () {

        let id = Number($(this).attr("data-id"));

        if (wishlist.includes(id)) {

            wishlist = wishlist.filter(item => item !== id);

        } else {

            wishlist.push(id);

        }

        $("#wishCount").text(wishlist.length);

        displayProducts(products);

    });

    // WISHLIST BUTTON

    $("#wishlistButton").click(function () {

        let wishlistProducts = products.filter(function (product) {
            return wishlist.includes(product.id);
        });

        displayProducts(wishlistProducts);

        document.getElementById("products").scrollIntoView({
            behavior: "smooth"
        });

    });

    // CHECKOUT

    $("#checkoutBtn").click(function () {

        if (cart.length === 0) {
            alert("Your Cart Is Empty!");
            return;
        }

        alert("Thank You For Shopping With AURA JEWELS!");

        cart = [];

        updateCart();

    });

    // LOGIN

    $("#loginBtn").click(function () {

        let email = $("#loginEmail").val();
        let password = $("#loginPassword").val();

        if (email === "" || password === "") {
            alert("Please Enter Email And Password!");
            return;
        }

        alert(" Login Successful!");

        bootstrap.Modal.getInstance(
            document.getElementById("loginModal")
        ).hide();

    });

    // TOAST

    function showToast(message) {

        $("#toastMessage").text(message);

        let toast = new bootstrap.Toast(
            document.getElementById("liveToast")
        );

        toast.show();

    }

    // FIRST PAGE LOAD

    displayProducts(products);

    updateCart();

});
