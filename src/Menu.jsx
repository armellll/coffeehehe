import { useState } from "react";

const pages = [
  {
    title: "Coffee",
    items: [
      {
        name: "Americano",
        description: "Rich espresso with hot water",
        price: "₱120",
      },
      {
        name: "Café Latte",
        description: "Espresso with steamed milk",
        price: "₱150",
      },
      {
        name: "Cappuccino",
        description: "Espresso, steamed milk and foam",
        price: "₱150",
      },
    ],
  },

  {
    title: "Pastries",
    items: [
      {
        name: "Croissant",
        description: "Freshly baked buttery croissant",
        price: "₱100",
      },
      {
        name: "Blueberry Muffin",
        description: "Soft muffin with blueberries",
        price: "₱110",
      },
      {
        name: "Cheesecake",
        description: "Creamy house cheesecake",
        price: "₱160",
      },
    ],
  },

  {
    title: "Food",
    items: [
      {
        name: "Club Sandwich",
        description: "Toasted sandwich with fresh ingredients",
        price: "₱220",
      },
      {
        name: "Pasta",
        description: "Creamy pasta made to order",
        price: "₱240",
      },
      {
        name: "Breakfast Plate",
        description: "A hearty breakfast served fresh",
        price: "₱250",
      },
    ],
  },
];

function Menu({ onClose }) {
  const [page, setPage] = useState(0);
  const [turning, setTurning] = useState(false);
  const [direction, setDirection] = useState("");

  const changePage = (newPage, direction) => {
    if (turning) return;

    setDirection(direction);
    setTurning(true);

    setTimeout(() => {
      setPage(newPage);
      setTurning(false);
    }, 500);
  };

  const nextPage = () => {
    if (page < pages.length - 1) {
      changePage(page + 1, "next");
    }
  };

  const previousPage = () => {
    if (page > 0) {
      changePage(page - 1, "previous");
    }
  };

  const currentPage = pages[page];

  return (
    <div className="menu-modal">

      <div className="menu-container">

        <button
          className="menu-close"
          onClick={onClose}
        >
          ×
        </button>

        <p className="menu-subtitle">OUR MENU</p>

        <h2>Coffee Shop Name</h2>

        <div className="book">

          <button
            className="menu-arrow"
            onClick={previousPage}
            disabled={page === 0 || turning}
          >
            ‹
          </button>

          <div
            className={`menu-page ${
              turning ? `page-turn-${direction}` : ""
            }`}
          >

            <h3>{currentPage.title}</h3>

            {currentPage.items.map((item, index) => (
              <div className="menu-item" key={index}>

                <div>
                  <h4>{item.name}</h4>
                  <p>{item.description}</p>
                </div>

                <span>{item.price}</span>

              </div>
            ))}

          </div>

          <button
            className="menu-arrow"
            onClick={nextPage}
            disabled={page === pages.length - 1 || turning}
          >
            ›
          </button>

        </div>

        <div className="page-indicator">
          {page + 1} / {pages.length}
        </div>

      </div>

    </div>
  );
}

export default Menu;