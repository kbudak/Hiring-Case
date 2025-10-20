(() => {
    const JSON_URL = "https://gist.githubusercontent.com/sevindi/8bcbde9f02c1d4abe112809c974e1f49/raw/9bf93b58df623a9b16f1db721cd0a7a539296cf0/products.json";
    const STORAGE_PRODUCTS_KEY = "carousel_products";
    const STORAGE_FAVS_KEY = "carousel_favs";
    const STORAGE_CART_KEY = "carousel_cart";
    const CAROUSEL_ID = "custom_product_carousel";
    
    const CAROUSEL_TITLE = "Beğenebileceğinizi düşündüklerimiz";
    
    const ALLOWED_PATHS = ["/", "/index.html", ""];
  
    const path = window.location.pathname;

    if (!ALLOWED_PATHS.includes(path)) {

      console.log("wrong page");
      return;
    }
  
    const formatPrice = (p) =>
      Number(p).toLocaleString("tr-TR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
  
    const loadLocal = (k) => {
      try {
        return JSON.parse(localStorage.getItem(k)) || [];
      } 
      catch {
        return [];
      }
    };
    const saveLocal = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  
    const style = document.createElement("style");

    style.innerHTML = `
    #${CAROUSEL_ID}-wrapper {
      width: 100%;
      max-width: 1240px; 
      margin: 40px auto;
      position: relative;
      padding: 0 50px; 
      box-sizing: border-box;
      font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
    }

    #${CAROUSEL_ID}-title {
      font-family: 'Quicksand-SemiBold', sans-serif;
      font-size: 24px;
      font-weight: 700;
      color: #333;
      margin-bottom: 20px;
    }

    #${CAROUSEL_ID}-container {
      display: flex;
      gap: 16px;
      overflow-x: auto;
      scroll-behavior: smooth;
      padding: 10px;
      margin: 0 -10px;
      scroll-snap-type: x mandatory;
    }

    #${CAROUSEL_ID}-container::-webkit-scrollbar { display: none; }
  
    .prod-card {
      flex-shrink: 0;
      flex-grow: 0;
      width: 220px;
      min-width: 220px;
      border: 1px solid #E0E0E0;
      border-radius: 8px;
      background: #fff;
      display: flex;
      flex-direction: column;
      position: relative;
      transition: box-shadow .2s;
      scroll-snap-align: start;
    }

    .prod-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.12);
    }


    .prod-header { 
      position: relative; 
      padding: 10px; 
    }

    .prod-img {
      width: 100%;
      height: 180px;
      object-fit: contain;
      cursor: pointer;
      border-radius: 4px;
    }

    .prod-info {
      padding: 0 12px 12px 12px;
      display: flex;
      flex-direction: column;
      flex-grow: 1;
    }

    .prod-brand {
      font-size: 14px;
      font-weight: 700;
      color: #333;
      margin-top: 8px;
    }

    .prod-name {
      font-size: 13px;
      font-weight: 400;
      height: 36px;
      overflow: hidden;
      margin-bottom: 4px;
      cursor: pointer;
      color: #555;
    }
    
    .fav-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      background: transparent;
      border: none;
      width: 28px;
      height: 28px;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
    }

    .fav-btn svg {
      width: 20px;
      height: 20px;
      stroke: #888; fill: none; stroke-width: 2;
    }

    .fav-btn.active svg {
      fill: #F7941D;
      stroke: #F7941D;
    }

    
    .rating-row {
      display: flex; align-items: center; gap: 4px; margin-bottom: 8px;
    }

    .rating-stars { color: #FDB913; font-size: 14px; }
    .rating-count { font-size: 12px; color: #999; }
    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-top: auto;
    }

    .price-block {
      display: flex;
      flex-direction: column;
    }

    .price-top-row {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 18px;
    }

    .price-old {
      text-decoration: line-through;
      color: #999;
      font-size: 13px;
    }


    .discount-badge-new {
      background-color: #2DB05D;
      color: white;
      font-size: 12px;
      font-weight: 700;
      padding: 2px 5px;
      border-radius: 4px;
    }


    .price-current {
      font-weight: 700;
      color: #111;
      font-size: 18px;
      margin-top: 2px;
    }

    .price-current.discounted-price {
      color: #2DB05D;
    }

    
    .cart-btn {
      background: #fff;
      border: none;
      border-radius: 50%;
      width: 34px;
      height: 34px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all .2s;
      font-size: 24px;
      color: #007bff;
      font-weight: 300;
      padding: 0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.1);
    }


    .cart-btn:hover { 
      background: #007bff;
      border-color: #007bff; 
      color: #fff;
      box-shadow: 0 2px 6px rgba(0, 123, 255, 0.4);
    }
    
    .arrow-btn {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 38px;
      height: 38px;
      border: none;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
      z-index: 10;
      color: #333;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      box-shadow: 0 1px 4px rgba(0,0,0,0.15);
      transition: all .2s;
    }


    .arrow-left { 
    left: 0; 
    }

    .arrow-right {
     right: 0;
    }

    .arrow-btn:hover { 
      background: #f8f8f8;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }


    .arrow-btn svg {
      width: 18px;
      height: 18px;
      color: #333;
    }
  

    @media(max-width: 768px) {
      #${CAROUSEL_ID}-wrapper {
        padding: 0 15px;
      }

      .arrow-btn {
        display: none;
      }
        
      #${CAROUSEL_ID}-title {
        font-size: 20px;
      }
    }
    `;


    document.head.appendChild(style);
  

    const wrapper = document.createElement("div");
    wrapper.id = `${CAROUSEL_ID}-wrapper`;
    


    wrapper.innerHTML = `
      <div id="${CAROUSEL_ID}-title">${CAROUSEL_TITLE}</div>
      <button class="arrow-btn arrow-left">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      </button>
      <button class="arrow-btn arrow-right">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
      </button>
      <div id="${CAROUSEL_ID}-container"></div>
    `;


    
    const container = wrapper.querySelector(`#${CAROUSEL_ID}-container`);
    const leftBtn = wrapper.querySelector(".arrow-left");
    const rightBtn = wrapper.querySelector(".arrow-right");
  


    const getScrollAmount = () => {

      const firstCard = container.querySelector('.prod-card');

      if (!firstCard) return 250; 

      const gap = parseFloat(getComputedStyle(container).gap) || 16; 
      const totalCardWidth = firstCard.offsetWidth + gap;

      const containerWidth = container.clientWidth;
      const visibleItems = Math.max(1, Math.floor(containerWidth / totalCardWidth));

      return Math.max(totalCardWidth, visibleItems * totalCardWidth); 

    };
  
    leftBtn.addEventListener("click", () => {

        container.scrollBy({ left: -getScrollAmount(), behavior: "smooth" });
    });
    rightBtn.addEventListener("click", () => {
      
        container.scrollBy({ left: getScrollAmount(), behavior: "smooth" });
    });
  
    let favs = new Set(loadLocal(STORAGE_FAVS_KEY));
    let cart = loadLocal(STORAGE_CART_KEY);
  

    const toggleFav = (id, btn) => {

      if (favs.has(id)) {
        favs.delete(id);
        btn.classList.remove("active");
      } 
      else {
        favs.add(id);
        btn.classList.add("active");
      }
      saveLocal(STORAGE_FAVS_KEY, [...favs]);

    };



    const addToCart = (id) => {
      if (!cart.includes(id)) cart.push(id);
      saveLocal(STORAGE_CART_KEY, cart);
      console.log(`Ürün (${id}) sepete eklendi!`);
    };



  
    const generateStars = (rating) => {
      let stars = '';
      for (let i = 1; i <= 5; i++) {
        stars += i <= rating ? '★' : '☆';
      }
      return stars;
    };



  
    (async () => {

      let products = [];
      try {

        const response = await fetch(JSON_URL);
        if (!response.ok) throw new Error('Network error');

        products = await response.json();
        saveLocal(STORAGE_PRODUCTS_KEY, products);
      } 
      catch (error) {

        console.log("API çekilemedi, cache kullanılıyor.");
        products = loadLocal(STORAGE_PRODUCTS_KEY);
      }
      
      const section1Slot = document.querySelector('cx-page-slot.Section1.has-components');
  
      if (section1Slot) {
          section1Slot.parentNode.insertBefore(wrapper, section1Slot.nextSibling);
      } 
      else {
          
          console.error("Section bulunamadı");
          return;
      }

      
      renderProducts(products);

    })();
  
    function renderProducts(products) {

      container.innerHTML = ""; 
      
      products.forEach(p => {

        const discounted = p.original_price > p.price;
        const discountPercent = discounted ? Math.round(((p.original_price - p.price) / p.original_price) * 100) : 0;
        
        const card = document.createElement("div");
        card.className = "prod-card";
        const rating = Math.floor(Math.random() * 2) + 4;
        const reviewCount = Math.floor(Math.random() * 150) + 10;
  
        card.innerHTML = `
          <div class="prod-header">
            <button class="fav-btn ${favs.has(p.id) ? "active" : ""}" data-id="${p.id}">
              <svg viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
            </button>
            <img class="prod-img" src="${p.img}" alt="${p.name}">
          </div>
          <div class="prod-info">
            <div class="prod-brand">${p.brand}</div>
            <div class="prod-name">${p.name}</div>
            <div class="rating-row">
              <span class="rating-stars">${generateStars(rating)}</span>
              <span class="rating-count">(${reviewCount})</span>
            </div>
            <div class="card-footer">
              <div class="price-block">
                <div class="price-top-row">
                  ${discounted ? `<span class="price-old">${formatPrice(p.original_price)} TL</span>` : ''}
                  ${discounted ? `<span class="discount-badge-new">%${discountPercent}</span>` : ''}
                </div>
                <div class="price-current ${discounted ? 'discounted-price' : ''}">${formatPrice(p.price)} TL</div>
              </div>
              <button class="cart-btn" data-id="${p.id}" title="Sepete Ekle">+</button>
            </div>
          </div>
        `;
        
        card.querySelector(".prod-img").addEventListener("click", () => window.open(p.url, "_blank"));
        card.querySelector(".prod-name").addEventListener("click", () => window.open(p.url, "_blank"));
        
        card.querySelector(".fav-btn").addEventListener("click", (e) => {
          e.stopPropagation(); toggleFav(p.id, e.currentTarget);
        });

        card.querySelector(".cart-btn").addEventListener("click", (e) => {
          e.stopPropagation(); addToCart(p.id);
        });

        container.appendChild(card);

      });
    }
  
  })();