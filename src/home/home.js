import React, { useEffect, useMemo, useState } from "react";
import {BannerTop} from "../components/Banner";
import "./home.css";


/* ---------------- MOCK API --------------------------------------------------------- */
function fetchProductsMock() {
  return new Promise((resolve, reject) => {
    const delay = 800 + Math.random() * 1500;
    const shouldFail = Math.random() < 0.3;

    setTimeout(() => {
      if (shouldFail) {
        reject(new Error("Network error: failed to load products"));
      } else {
        resolve([
  { id: 1, name: "Laptop", category: "Electronics", price: 65000, rating: 4.6, inStock: true, createdAt: "2025-01-10", link: "https://picsum.photos/seed/1/200/300" },
  { id: 2, name: "Smartphone", category: "Electronics", price: 32000, rating: 4.4, inStock: false, createdAt: "2025-01-15", link: "https://picsum.photos/seed/2/200/300" },
  { id: 3, name: "Headphones", category: "Accessories", price: 3500, rating: 4.1, inStock: true, createdAt: "2024-12-20", link: "https://picsum.photos/seed/3/200/300" },
  { id: 4, name: "Keyboard", category: "Accessories", price: 2200, rating: 4.0, inStock: true, createdAt: "2024-11-02", link: "https://picsum.photos/seed/4/200/300" },
  { id: 5, name: "Monitor", category: "Electronics", price: 18000, rating: 4.5, inStock: true, createdAt: "2025-02-01", link: "https://picsum.photos/seed/5/200/300" },

  { id: 6, name: "Mouse", category: "Accessories", price: 1200, rating: 3.9, inStock: false, createdAt: "2024-10-18", link: "https://picsum.photos/seed/6/200/300" },
  { id: 7, name: "Smart Watch", category: "Electronics", price: 9500, rating: 4.2, inStock: true, createdAt: "2025-01-05", link: "https://picsum.photos/seed/7/200/300" },
  { id: 8, name: "Bluetooth Speaker", category: "Electronics", price: 4500, rating: 4.3, inStock: true, createdAt: "2024-12-11", link: "https://picsum.photos/seed/8/200/300" },
  { id: 9, name: "USB Cable", category: "Accessories", price: 399, rating: 3.8, inStock: true, createdAt: "2024-09-25", link: "https://picsum.photos/seed/9/200/300" },
  { id: 10, name: "Power Bank", category: "Electronics", price: 1800, rating: 4.1, inStock: false, createdAt: "2024-12-30", link: "https://picsum.photos/seed/10/200/300" },

  { id: 11, name: "Desk Lamp", category: "Home", price: 1600, rating: 4.0, inStock: true, createdAt: "2024-11-15", link: "https://picsum.photos/seed/11/200/300" },
  { id: 12, name: "Office Chair", category: "Home", price: 7200, rating: 4.4, inStock: true, createdAt: "2024-10-05", link: "https://picsum.photos/seed/12/200/300" },
  { id: 13, name: "Backpack", category: "Fashion", price: 2400, rating: 4.2, inStock: true, createdAt: "2024-11-22", link: "https://picsum.photos/seed/13/200/300" },
  { id: 14, name: "Wireless Earbuds", category: "Electronics", price: 5200, rating: 4.3, inStock: false, createdAt: "2025-01-08", link: "https://picsum.photos/seed/14/200/300" },
  { id: 15, name: "Tablet", category: "Electronics", price: 28000, rating: 4.5, inStock: true, createdAt: "2025-02-03", link: "https://picsum.photos/seed/15/200/300" },

  { id: 16, name: "Printer", category: "Electronics", price: 15000, rating: 4.1, inStock: true, createdAt: "2024-12-08", link: "https://picsum.photos/seed/16/200/300" },
  { id: 17, name: "Router", category: "Electronics", price: 2600, rating: 4.0, inStock: true, createdAt: "2024-10-29", link: "https://picsum.photos/seed/17/200/300" },
  { id: 18, name: "Webcam", category: "Accessories", price: 3200, rating: 4.2, inStock: false, createdAt: "2024-11-12", link: "https://picsum.photos/seed/18/200/300" },
  { id: 19, name: "External Hard Drive", category: "Electronics", price: 6200, rating: 4.4, inStock: true, createdAt: "2024-12-01", link: "https://picsum.photos/seed/19/200/300" },
  { id: 20, name: "SSD 1TB", category: "Electronics", price: 8800, rating: 4.6, inStock: true, createdAt: "2025-01-20", link: "https://picsum.photos/seed/20/200/300" },

  { id: 21, name: "T-Shirt", category: "Fashion", price: 799, rating: 4.0, inStock: true, createdAt: "2024-09-15", link: "https://picsum.photos/seed/21/200/300" },
  { id: 22, name: "Jeans", category: "Fashion", price: 2200, rating: 4.3, inStock: false, createdAt: "2024-10-10", link: "https://picsum.photos/seed/22/200/300" },
  { id: 23, name: "Sneakers", category: "Fashion", price: 4200, rating: 4.5, inStock: true, createdAt: "2024-11-05", link: "https://picsum.photos/seed/23/200/300" },
  { id: 24, name: "Jacket", category: "Fashion", price: 5200, rating: 4.4, inStock: true, createdAt: "2024-12-18", link: "https://picsum.photos/seed/24/200/300" },
  { id: 25, name: "Cap", category: "Fashion", price: 499, rating: 3.9, inStock: true, createdAt: "2024-08-25", link: "https://picsum.photos/seed/25/200/300" },

  { id: 26, name: "Sofa Cushion", category: "Home", price: 1200, rating: 4.1, inStock: true, createdAt: "2024-09-30", link: "https://picsum.photos/seed/26/200/300" },
  { id: 27, name: "Wall Clock", category: "Home", price: 1800, rating: 4.2, inStock: false, createdAt: "2024-10-12", link: "https://picsum.photos/seed/27/200/300" },
  { id: 28, name: "Bookshelf", category: "Home", price: 6200, rating: 4.4, inStock: true, createdAt: "2024-11-28", link: "https://picsum.photos/seed/28/200/300" },
  { id: 29, name: "Coffee Table", category: "Home", price: 8800, rating: 4.3, inStock: true, createdAt: "2024-12-22", link: "https://picsum.photos/seed/29/200/300" },
  { id: 30, name: "Curtains", category: "Home", price: 2600, rating: 4.0, inStock: false, createdAt: "2024-09-05", link: "https://picsum.photos/seed/30/200/300" },

  { id: 31, name: "Gaming Mouse", category: "Accessories", price: 2600, rating: 4.5, inStock: true, createdAt: "2025-01-12", link: "https://picsum.photos/seed/31/200/300" },
  { id: 32, name: "Gaming Keyboard", category: "Accessories", price: 5200, rating: 4.6, inStock: true, createdAt: "2025-01-18", link: "https://picsum.photos/seed/32/200/300" },
  { id: 33, name: "Gaming Chair", category: "Home", price: 14500, rating: 4.4, inStock: false, createdAt: "2024-12-28", link: "https://picsum.photos/seed/33/200/300" },
  { id: 34, name: "VR Headset", category: "Electronics", price: 38000, rating: 4.6, inStock: true, createdAt: "2025-02-04", link: "https://picsum.photos/seed/34/200/300" },
  { id: 35, name: "Action Camera", category: "Electronics", price: 21000, rating: 4.3, inStock: true, createdAt: "2025-01-25", link: "https://picsum.photos/seed/35/200/300" },

  { id: 36, name: "Tripod", category: "Accessories", price: 1800, rating: 4.0, inStock: true, createdAt: "2024-11-02", link: "https://picsum.photos/seed/36/200/300" },
  { id: 37, name: "Microphone", category: "Accessories", price: 6200, rating: 4.4, inStock: false, createdAt: "2024-12-14", link: "https://picsum.photos/seed/37/200/300" },
  { id: 38, name: "Soundbar", category: "Electronics", price: 14500, rating: 4.5, inStock: true, createdAt: "2025-01-03", link: "https://picsum.photos/seed/38/200/300" },
  { id: 39, name: "Television", category: "Electronics", price: 42000, rating: 4.7, inStock: true, createdAt: "2025-02-02", link: "https://picsum.photos/seed/39/200/300" },
  { id: 40, name: "Set-Top Box", category: "Electronics", price: 3200, rating: 4.1, inStock: false, createdAt: "2024-10-08", link: "https://picsum.photos/seed/40/200/300" },

  { id: 41, name: "Mixer Grinder", category: "Home", price: 4800, rating: 4.3, inStock: true, createdAt: "2024-11-20", link: "https://picsum.photos/seed/41/200/300" },
  { id: 42, name: "Air Fryer", category: "Home", price: 7200, rating: 4.5, inStock: true, createdAt: "2025-01-07", link: "https://picsum.photos/seed/42/200/300" },
  { id: 43, name: "Water Purifier", category: "Home", price: 16500, rating: 4.4, inStock: false, createdAt: "2024-12-05", link: "https://picsum.photos/seed/43/200/300" },
  { id: 44, name: "Iron Box", category: "Home", price: 2200, rating: 4.0, inStock: true, createdAt: "2024-09-18", link: "https://picsum.photos/seed/44/200/300" },
  { id: 45, name: "Vacuum Cleaner", category: "Home", price: 9800, rating: 4.3, inStock: true, createdAt: "2025-01-14", link: "https://picsum.photos/seed/45/200/300" },

  { id: 46, name: "Ceiling Fan", category: "Home", price: 4200, rating: 4.2, inStock: true, createdAt: "2024-10-22", link: "https://picsum.photos/seed/46/200/300" },
  { id: 47, name: "Table Fan", category: "Home", price: 2600, rating: 4.1, inStock: false, createdAt: "2024-09-10", link: "https://picsum.photos/seed/47/200/300" },
  { id: 48, name: "Air Conditioner", category: "Electronics", price: 38000, rating: 4.6, inStock: true, createdAt: "2025-02-06", link: "https://picsum.photos/seed/48/200/300" },
  { id: 49, name: "Refrigerator", category: "Electronics", price: 42000, rating: 4.5, inStock: false, createdAt: "2025-01-29", link: "https://picsum.photos/seed/49/200/300" },
  { id: 50, name: "Washing Machine", category: "Electronics", price: 36000, rating: 4.4, inStock: true, createdAt: "2025-01-22", link: "https://picsum.photos/seed/50/200/300" },

  { id: 51, name: "Dishwasher", category: "Electronics", price: 48000, rating: 4.3, inStock: false, createdAt: "2025-02-07", link: "https://picsum.photos/seed/51/200/300" },
  { id: 52, name: "Induction Cooktop", category: "Home", price: 3800, rating: 4.1, inStock: true, createdAt: "2024-11-19", link: "https://picsum.photos/seed/52/200/300" },
  { id: 53, name: "Electric Kettle", category: "Home", price: 2100, rating: 4.2, inStock: true, createdAt: "2024-10-04", link: "https://picsum.photos/seed/53/200/300" },
  { id: 54, name: "Toaster", category: "Home", price: 1800, rating: 4.0, inStock: false, createdAt: "2024-09-27", link: "https://picsum.photos/seed/54/200/300" },
  { id: 55, name: "Rice Cooker", category: "Home", price: 3200, rating: 4.3, inStock: true, createdAt: "2024-12-09", link: "https://picsum.photos/seed/55/200/300" },

  { id: 56, name: "Pressure Cooker", category: "Home", price: 2600, rating: 4.4, inStock: true, createdAt: "2024-11-01", link: "https://picsum.photos/seed/56/200/300" },
  { id: 57, name: "Gas Stove", category: "Home", price: 7200, rating: 4.2, inStock: false, createdAt: "2024-10-15", link: "https://picsum.photos/seed/57/200/300" },
  { id: 58, name: "Smart Bulb", category: "Electronics", price: 899, rating: 4.1, inStock: true, createdAt: "2024-12-19", link: "https://picsum.photos/seed/58/200/300" },
  { id: 59, name: "Extension Board", category: "Accessories", price: 699, rating: 4.0, inStock: true, createdAt: "2024-09-08", link: "https://picsum.photos/seed/59/200/300" },
  { id: 60, name: "Surge Protector", category: "Accessories", price: 1400, rating: 4.2, inStock: false, createdAt: "2024-10-26", link: "https://picsum.photos/seed/60/200/300" },

  { id: 61, name: "DSLR Camera", category: "Electronics", price: 54000, rating: 4.7, inStock: true, createdAt: "2025-01-28", link: "https://picsum.photos/seed/61/200/300" },
  { id: 62, name: "Mirrorless Camera", category: "Electronics", price: 62000, rating: 4.8, inStock: false, createdAt: "2025-02-01", link: "https://picsum.photos/seed/62/200/300" },
  { id: 63, name: "Camera Lens", category: "Accessories", price: 28000, rating: 4.6, inStock: true, createdAt: "2024-12-12", link: "https://picsum.photos/seed/63/200/300" },
  { id: 64, name: "Flash Light", category: "Accessories", price: 3200, rating: 4.3, inStock: true, createdAt: "2024-11-07", link: "https://picsum.photos/seed/64/200/300" },
  { id: 65, name: "Memory Card 128GB", category: "Accessories", price: 1800, rating: 4.4, inStock: false, createdAt: "2024-10-03", link: "https://picsum.photos/seed/65/200/300" },

  { id: 66, name: "Laptop Stand", category: "Accessories", price: 2200, rating: 4.2, inStock: true, createdAt: "2024-12-27", link: "https://picsum.photos/seed/66/200/300" },
  { id: 67, name: "Cooling Pad", category: "Accessories", price: 1600, rating: 4.1, inStock: true, createdAt: "2024-11-16", link: "https://picsum.photos/seed/67/200/300" },
  { id: 68, name: "Docking Station", category: "Accessories", price: 8200, rating: 4.4, inStock: false, createdAt: "2025-01-02", link: "https://picsum.photos/seed/68/200/300" },
  { id: 69, name: "Graphics Card", category: "Electronics", price: 68000, rating: 4.8, inStock: true, createdAt: "2025-02-08", link: "https://picsum.photos/seed/69/200/300" },
  { id: 70, name: "Processor", category: "Electronics", price: 32000, rating: 4.7, inStock: false, createdAt: "2025-01-31", link: "https://picsum.photos/seed/70/200/300" },

  { id: 71, name: "Motherboard", category: "Electronics", price: 18500, rating: 4.5, inStock: true, createdAt: "2024-12-21", link: "https://picsum.photos/seed/71/200/300" },
  { id: 72, name: "RAM 16GB", category: "Electronics", price: 6200, rating: 4.6, inStock: true, createdAt: "2024-11-29", link: "https://picsum.photos/seed/72/200/300" },
  { id: 73, name: "Power Supply Unit", category: "Electronics", price: 5200, rating: 4.3, inStock: false, createdAt: "2024-10-17", link: "https://picsum.photos/seed/73/200/300" },
  { id: 74, name: "PC Cabinet", category: "Electronics", price: 7800, rating: 4.4, inStock: true, createdAt: "2024-12-03", link: "https://picsum.photos/seed/74/200/300" },
  { id: 75, name: "Gaming Console", category: "Electronics", price: 48000, rating: 4.8, inStock: false, createdAt: "2025-02-05", link: "https://picsum.photos/seed/75/200/300" },

  { id: 76, name: "Game Controller", category: "Accessories", price: 4200, rating: 4.5, inStock: true, createdAt: "2025-01-09", link: "https://picsum.photos/seed/76/200/300" },
  { id: 77, name: "VR Controller", category: "Accessories", price: 7200, rating: 4.4, inStock: true, createdAt: "2025-01-16", link: "https://picsum.photos/seed/77/200/300" },
  { id: 78, name: "Fitness Band", category: "Electronics", price: 2800, rating: 4.2, inStock: false, createdAt: "2024-12-10", link: "https://picsum.photos/seed/78/200/300" },
  { id: 79, name: "Smart Scale", category: "Electronics", price: 3200, rating: 4.1, inStock: true, createdAt: "2024-11-06", link: "https://picsum.photos/seed/79/200/300" },
  { id: 80, name: "Blood Pressure Monitor", category: "Electronics", price: 2600, rating: 4.3, inStock: true, createdAt: "2024-12-24", link: "https://picsum.photos/seed/80/200/300" },

  { id: 81, name: "Thermometer", category: "Electronics", price: 1200, rating: 4.0, inStock: false, createdAt: "2024-09-19", link: "https://picsum.photos/seed/81/200/300" },
  { id: 82, name: "Hair Dryer", category: "Home", price: 2200, rating: 4.2, inStock: true, createdAt: "2024-10-31", link: "https://picsum.photos/seed/82/200/300" },
  { id: 83, name: "Trimmer", category: "Home", price: 1800, rating: 4.3, inStock: true, createdAt: "2024-11-18", link: "https://picsum.photos/seed/83/200/300" },
  { id: 84, name: "Shaver", category: "Home", price: 2600, rating: 4.1, inStock: false, createdAt: "2024-10-06", link: "https://picsum.photos/seed/84/200/300" },
  { id: 85, name: "Electric Toothbrush", category: "Home", price: 3200, rating: 4.4, inStock: true, createdAt: "2024-12-16", link: "https://picsum.photos/seed/85/200/300" },

  { id: 86, name: "Water Bottle", category: "Accessories", price: 699, rating: 4.0, inStock: true, createdAt: "2024-09-03", link: "https://picsum.photos/seed/86/200/300" },
  { id: 87, name: "Lunch Box", category: "Accessories", price: 899, rating: 4.1, inStock: false, createdAt: "2024-10-13", link: "https://picsum.photos/seed/87/200/300" },
  { id: 88, name: "Travel Mug", category: "Accessories", price: 1200, rating: 4.2, inStock: true, createdAt: "2024-11-27", link: "https://picsum.photos/seed/88/200/300" },
  { id: 89, name: "Electric Scooter", category: "Electronics", price: 52000, rating: 4.5, inStock: true, createdAt: "2025-02-09", link: "https://picsum.photos/seed/89/200/300" },
  { id: 90, name: "Helmet", category: "Accessories", price: 3200, rating: 4.3, inStock: false, createdAt: "2024-12-06", link: "https://picsum.photos/seed/90/200/300" },

  { id: 91, name: "Car Dash Cam", category: "Electronics", price: 7200, rating: 4.4, inStock: true, createdAt: "2025-01-06", link: "https://picsum.photos/seed/91/200/300" },
  { id: 92, name: "Car Vacuum Cleaner", category: "Accessories", price: 2600, rating: 4.1, inStock: true, createdAt: "2024-11-09", link: "https://picsum.photos/seed/92/200/300" },
  { id: 93, name: "GPS Tracker", category: "Electronics", price: 4800, rating: 4.2, inStock: false, createdAt: "2024-12-26", link: "https://picsum.photos/seed/93/200/300" },
  { id: 94, name: "Car Charger", category: "Accessories", price: 899, rating: 4.0, inStock: true, createdAt: "2024-09-14", link: "https://picsum.photos/seed/94/200/300" },
  { id: 95, name: "Jump Starter", category: "Accessories", price: 5200, rating: 4.3, inStock: true, createdAt: "2024-12-31", link: "https://picsum.photos/seed/95/200/300" },

  { id: 96, name: "Electric Kettle Pro", category: "Home", price: 2600, rating: 4.4, inStock: false, createdAt: "2025-01-04", link: "https://picsum.photos/seed/96/200/300" },
  { id: 97, name: "Smart Door Lock", category: "Electronics", price: 18500, rating: 4.6, inStock: true, createdAt: "2025-02-10", link: "https://picsum.photos/seed/97/200/300" },
  { id: 98, name: "Security Camera", category: "Electronics", price: 7200, rating: 4.5, inStock: true, createdAt: "2025-01-27", link: "https://picsum.photos/seed/98/200/300" },
  { id: 99, name: "Smart Door Bell", category: "Electronics", price: 5200, rating: 4.4, inStock: false, createdAt: "2025-01-19", link: "https://picsum.photos/seed/99/200/300" },
  { id: 100, name: "Robot Vacuum Cleaner", category: "Home", price: 42000, rating: 4.7, inStock: true, createdAt: "2025-02-11", link: "https://picsum.photos/seed/100/200/300" }
]);
      }
    }, delay);
  });
}




/* ---------------- APP ---------------- */
export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(70000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 20;

  const loadProducts = async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchProductsMock();
      setProducts(data);
      localStorage.setItem("products_cache", JSON.stringify(data));
    } catch (err) {
      setError(err.message);
      const cached = localStorage.getItem("products_cache");
      if (cached) setProducts(JSON.parse(cached));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ---------------- FILTER + SORT ---------------- */
  const filteredProducts = useMemo(() => {
    let data = [...products];

    if (search) {
      data = data.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }

    if (categories.length > 0) {
      data = data.filter(p => categories.includes(p.category));
    }

    data = data.filter(p => p.price <= maxPrice);

    if (inStockOnly) {
      data = data.filter(p => p.inStock);
    }

    switch (sortBy) {
      case "price-asc":
        data.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        data.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        data.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return data;
  }, [products, search, categories, maxPrice, inStockOnly, sortBy]);

  /* ---------------- PAGINATION ---------------- */
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <div style={styles.container}>
        <BannerTop />
      <h2>🛒 Product Catalog</h2>

      {/* FILTERS */}
      <div style={styles.filters}>
       {/* <input placeholder="Search by name" value={search} onChange={e => setSearch(e.target.value)} /> */}

      <div className="search-box">
        <svg
          className="search-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2" >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} />
      </div>


        {/* <select multiple value={categories} onChange={e => setCategories([...e.target.selectedOptions].map(o => o.value))}>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select> */}


        <div style={{ padding: "8px 0" }}>
          <strong>Categories</strong>

          <label style={{ display: "block", marginTop: 6 }}>
            <input
              type="checkbox"
              value="Electronics"
              checked={categories.includes("Electronics")}
              onChange={(e) => {
                if (e.target.checked) {
                  setCategories([...categories, "Electronics"]);
                } else {
                  setCategories(categories.filter(c => c !== "Electronics"));
                }
              }}
            />
            {" "}Electronics
          </label>

          <label style={{ display: "block", marginTop: 4 }}>
            <input
              type="checkbox"
              value="Accessories"
              checked={categories.includes("Accessories")}
              onChange={(e) => {
                if (e.target.checked) {
                  setCategories([...categories, "Accessories"]);
                } else {
                  setCategories(categories.filter(c => c !== "Accessories"));
                }
              }}
            />
            {" "}Accessories
          </label>
          <label style={{ display: "block", marginTop: 4 }}>
            <input
              type="checkbox"
              value="Home"
              checked={categories.includes("Home")}
              onChange={(e) => {
                if (e.target.checked) {
                  setCategories([...categories, "Home"]);
                } else {
                  setCategories(categories.filter(c => c !== "Home"));
                }
              }}
            />
            {" "}Home
          </label>


           <label style={{ display: "block", marginTop: 4 }}>
            <input
              type="checkbox"
              value="Fashion"
              checked={categories.includes("Fashion")}
              onChange={(e) => {
                if (e.target.checked) {
                  setCategories([...categories, "Fashion"]);
                } else {
                  setCategories(categories.filter(c => c !== "Fashion"));
                }
              }}
            />
            {" "}Fashion
          </label>

        </div>


        <label>
          Max Price: ₹{maxPrice}
          <input type="range" min="1000" max="70000" step="1000" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} />
        </label>

        <label>
          <input type="checkbox" checked={inStockOnly} onChange={e => setInStockOnly(e.target.checked)} /> In stock only
        </label>

        {/* <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="price-asc">Price ↑</option>
          <option value="price-desc">Price ↓</option>
          <option value="rating">Rating</option>
        </select> */}

        <div className="sort-wrapper">
  <label className="sort-label">Sort by</label>
  <select
    className="sort-select"
    value={sortBy}
    onChange={e => setSortBy(e.target.value)}
  >
    <option value="newest">Newest</option>
    <option value="price-asc">Price: Low to High</option>
    <option value="price-desc">Price: High to Low</option>
    <option value="rating">Top Rated</option>
  </select>
</div>



      </div>

      {loading && <p>Loading products…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* PRODUCTS */}
      <div style={styles.grid}>
        {paginatedProducts.map(p => (
          <div key={p.id} style={styles.card}>
            <img src={p.link} alt="p.name" style={{ width: "100%" }} />
            <h4>{p.name}</h4>
            <p>{p.category}</p>
            <p>₹ {p.price}</p>
            <p>⭐ {p.rating}</p>
            <p>{p.inStock ? "In stock" : "Out of stock"}</p>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      <div style={styles.pagination}>
        {Array.from({ length: totalPages }).map((_, i) => (
          <button key={i} onClick={() => setPage(i + 1)} disabled={page === i + 1}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */
const styles = {
  container: { 
    width: "100%",
    /* margin: "40px auto",  */
    fontFamily: "sans-serif" 
  },
  filters: { 
    display: "grid", 
    gap: 10, 
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", 
    marginBottom: 20 }, 
  grid: { 
  display: "grid",
  gap: 16,
  gridTemplateColumns: "repeat(auto-fill, minmax(200px, 200px))",
  justifyContent: "start"
},

  card: { padding: 16, borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,.1)"  },
  pagination: { 
    marginTop: 20, 
    display: "flex", 
    gap: 8,
    marginBottom: 40,
    marginRight: 40,
    justifyContent: "flex-end"
  },
};