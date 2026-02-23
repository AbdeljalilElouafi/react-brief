import React from 'react';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const pages = Array.from({ length: totalPages }, (_, i) => i);

    if (totalPages <= 1) return null;

    return (
        <div className="pagination">
            <button
                className="btn btn-secondary"
                disabled={currentPage === 0}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Précédent
            </button>

            {pages.map(page => (
                <button
                    key={page}
                    className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onPageChange(page)}
                >
                    {page + 1}
                </button>
            ))}

            <button
                className="btn btn-secondary"
                disabled={currentPage >= totalPages - 1}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Suivant
            </button>
        </div>
    );
};
