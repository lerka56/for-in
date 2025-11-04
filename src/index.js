/**
 * Sorts object properties with custom order
 * @param {Object} obj - The object to sort
 * @param {Array} order - Array of keys defining the sort order
 * @returns {Array} Array of {key, value} objects sorted according to order
 */
export default function orderByProps(obj, order = []) {
    if (typeof obj !== 'object' || obj === null) {
      throw new Error('First argument must be an object');
    }
  
    if (!Array.isArray(order)) {
      throw new Error('Second argument must be an array');
    }
  
    const result = [];
    const remainingProps = [];
    const processedKeys = new Set(); // Для отслеживания уже обработанных ключей
  
    // First, add properties in the specified order
    for (const key of order) {
      if (key in obj && !processedKeys.has(key)) {
        result.push({ key, value: obj[key] });
        processedKeys.add(key);
      }
    }
  
    // Then, collect remaining properties using for...in
    for (const key in obj) {
      if (!processedKeys.has(key)) {
        remainingProps.push({ key, value: obj[key] });
      }
    }
  
    // Sort remaining properties alphabetically
    remainingProps.sort((a, b) => a.key.localeCompare(b.key));
  
    // Combine both arrays
    return [...result, ...remainingProps];
  }