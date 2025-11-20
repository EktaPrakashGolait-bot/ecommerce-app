// utils/mergeOrderItems.js

export const mergeOrderItems = (items) => {
  const mergedItems = [];

  items.forEach((item) => {
    // ✅ Find item with SAME name AND SAME size
    const existingItem = mergedItems.find(
      (i) => i.name === item.name && i.sizes === item.sizes
    );

    if (existingItem) {
      // Increase quantity only if same size
      existingItem.quantity += item.quantity;
    } else {
      // Otherwise push as a separate entry
      mergedItems.push({ ...item });
    }
  });

  return mergedItems;
};
