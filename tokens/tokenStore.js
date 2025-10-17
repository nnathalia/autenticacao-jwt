const tokenStore = [];

function addRefreshToken(token) {
  tokenStore.push(token);
}

function removeRefreshToken(token) {
  const index = tokenStore.indexOf(token);
  if (index > -1) {
    tokenStore.splice(index, 1);
  }
}

module.exports = { tokenStore, addRefreshToken, removeRefreshToken};