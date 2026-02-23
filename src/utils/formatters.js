/**
 * Formats a given number as a currency string with 2 decimal places.
 * Requirement: "Montants affichés avec 2 décimales"
 * @param {number|string} amount 
 * @returns {string} Formatted amount
 */
export const formatCurrency = (amount) => {
    const num = Number(amount);
    if (isNaN(num)) return '0.00 DH';
    return (Math.round(num * 100 + Number.EPSILON) / 100).toFixed(2) + ' DH';
};
