/**
 * @typedef {Object} Product
 * @property {number} id
 * @property {string} name
 * @property {string} category
 * @property {number} price
 * @property {string} imageUrl
 * @property {number} rating
 * @property {number} reviewCount
 * @property {string} description
 * @property {string[]} details
 */

/**
 * @enum {string}
 */
const Page = {
  Home: 'HOME',
  Products: 'PRODUCTS',
  ProductDetail: 'PRODUCT_DETAIL',
  Login: 'LOGIN',
  Register: 'REGISTER',
  Profile: 'PROFILE',
  NewArrivals: 'NEW_ARRIVALS',
  About: 'ABOUT',
  Contact: 'CONTACT',
};

export { Page };
