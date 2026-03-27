import React from "react";
import "../../Style/BackOffice/Pagination.css";

const Pagination = ({ totalPages, currentPage, setCurrentPage }) => {
  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Générer les numéros de pages à afficher
  let pages = [];
  
  if (totalPages <= 3) {
    // Si totalPages est 3 ou moins, afficher toutes les pages
    pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  } else {
    if (currentPage <= 2) {
      // Si on est sur les premières pages, afficher 1, 2, 3, ... n
      pages = [1, 2, 3, "...", totalPages];
    } else if (currentPage >= totalPages - 1) {
      // Si on est sur les dernières pages, afficher 1, ... (n-2), (n-1), n
      pages = [1, "...", totalPages - 2, totalPages - 1, totalPages];
    } else {
      // Sinon, afficher (currentPage-1), currentPage, (currentPage+1), ... n
      pages = [1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages];
    }
  }

  return (
    <div className="pagination">
      <button onClick={handlePrev} disabled={currentPage === 1} id="button">⬅ Prev</button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span key={index} className="dots">...</span>
        ) : (
          <button 
            key={index} 
            onClick={() => setCurrentPage(page)} 
            className={currentPage === page ? "active" : ""}
          >
            {page}
          </button>
        )
      )}

      <button onClick={handleNext} disabled={currentPage === totalPages} id="button">Next ➡</button>
    </div>
  );
};

export default Pagination;
