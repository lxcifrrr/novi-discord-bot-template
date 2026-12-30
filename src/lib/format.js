function formatCoins(amount) {
  return `${Number(amount).toLocaleString('en-GB')} coins`;
}

function capitalise(text) {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
}

module.exports = { formatCoins, capitalise };
