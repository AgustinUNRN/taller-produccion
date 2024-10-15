
import {environment} from "../../environments/environment";

const query = 'query-';
const command = 'command-';
const movieBaseUrl = 'movies';
const genreBaseUrl = 'genres';
const productTypeBaseUrl = 'product-types';
const unitOfMeasurementBaseUrl = 'unit-of-measurements';
const inventoryBaseUrl = 'inventories';
const searchProductBaseUrl = 'products-search'
const description = 'description';
const image = 'image';
const brandBaseUrl = 'brands';
const saleBaseUrl = 'sales';
const saleBaseStatisticUrl = 'statistics';
const shoppingCartBaseUrl = 'shopping-carts';
const noteBaseUrl = 'notes';
const providerBaseUrl = 'providers';
const purchaseBaseUrl = 'purchases';
const page = '/page' ;
const filter = '/filter';
const sort = '/sort';
const add = 'add';
const subtract = 'subtract';
const paymentTypeBaseUrl = 'payment-types';
const path = '/'
let init = '/init';
const barcode = 'barcode';
const userBaseUrl = 'users';
const username = 'username';
const endorsementBaseUrl = 'endorsements';
const commerceBaseUrl = 'commerces';
const name: string = 'name';
export const queryUserEndpoint = {
  url: environment.baseUrl + query + userBaseUrl,
  filter: environment.baseUrl + query + userBaseUrl + '/filter',
  allEnabled: environment.baseUrl + userBaseUrl,
  employees : "/employees",
}
export const userEndpoint = {
  url: environment.baseUrl + 'users',
  filter: environment.baseUrl + 'users/filter',
  allEnabled: environment.baseUrl + 'users',
  employees : "/employees",
}
//productTypes url for update, create and

const commerce = 'commerces';
const category = 'categories';
export const queryMoviesEndpoint = {
  page: environment.baseUrl + query + movieBaseUrl +page,
  sort: environment.baseUrl + query + movieBaseUrl +'/page/sort',
  filter: environment.baseUrl + query + movieBaseUrl + '/filter',
  getByBarcode: environment.baseUrl + query + movieBaseUrl + '/barcode',
  getByDescription: environment.baseUrl + query + movieBaseUrl + '/description',
  all: environment.baseUrl + query + movieBaseUrl,
  findById: environment.baseUrl + query + movieBaseUrl + path,
  generateBarcode: environment.baseUrl + query + movieBaseUrl + path + barcode + path + image + path,
  findByBarcode: environment.baseUrl + query + movieBaseUrl + path + barcode + path,
  findByDescription: environment.baseUrl + query + movieBaseUrl + path + name + path,
  getByBarcodeAndUsernameDistinct: environment.baseUrl + query + movieBaseUrl + path,
  findByBrandAndDescription: environment.baseUrl + query + movieBaseUrl + path,
  findByCommerce: environment.baseUrl + query + movieBaseUrl + path + commerce + path,
  findByCategory: environment.baseUrl + query + movieBaseUrl + path + category + path ,
  findAllOrderByPrice: environment.baseUrl + query + movieBaseUrl + '/order/price',
  findAllOrderByStock: environment.baseUrl + query + movieBaseUrl + '/order/stock',
  findAllOrderByBrand: environment.baseUrl + query + movieBaseUrl + '/order/brand',


}
export const commandProductsEndpoint = {
  url: environment.baseUrl + command + movieBaseUrl,
  addStockByBarcode: environment.baseUrl + command + movieBaseUrl+  '/barcode/stock/add',
  substractStockByBarcode: environment.baseUrl + command + movieBaseUrl + '/barcode/stock/subtract',
  price: environment.baseUrl + command +  movieBaseUrl + '/price',
}
//product types url for update, create and
export const queryProductTypesEndpoint = {
  filter: environment.baseUrl + query  + productTypeBaseUrl + '/filter',
  findAll: environment.baseUrl + query  + productTypeBaseUrl,
  findAllAndOrder: environment.baseUrl + query  + productTypeBaseUrl + '/order-by-asc',
  page: environment.baseUrl + query  + productTypeBaseUrl + page ,
  pageSort: environment.baseUrl + query  + productTypeBaseUrl + '/page/sort',
  findById: environment.baseUrl + query  + productTypeBaseUrl + path,
}
export const commandProductTypesEndpoint = {
  create : environment.baseUrl + command + productTypeBaseUrl,
  update: environment.baseUrl + command + productTypeBaseUrl + path,
  delete: environment.baseUrl + command + productTypeBaseUrl + path,
  url: environment.baseUrl + command + productTypeBaseUrl,
}

//Unit of measurement url for update, create and delete
export const queryUnitOfMeasurementsEndpoint = {
  filter: environment.baseUrl + query + unitOfMeasurementBaseUrl + '/filter',
  allEnabled: environment.baseUrl + query + unitOfMeasurementBaseUrl + 'unit-of-measurements',
  findById: environment.baseUrl + query + unitOfMeasurementBaseUrl + path,
  findAll: environment.baseUrl + query + unitOfMeasurementBaseUrl,


}
export const commandUnitOfMeasurementsEndpoint = {
  url: environment.baseUrl + command + unitOfMeasurementBaseUrl,
}

export const queryInventoriesEndpoint = {
  findAll: environment.baseUrl + query + inventoryBaseUrl,
  findByIdProduct: environment.baseUrl + query + inventoryBaseUrl + '/id-product',
  findById: environment.baseUrl + query + inventoryBaseUrl + '/id',
  enabled: environment.baseUrl + query + inventoryBaseUrl,
  stock: environment.baseUrl + query + inventoryBaseUrl + '/stock',
}
export const commandInventoriesEndpoint = {
  url: environment.baseUrl + command + inventoryBaseUrl,
  addStock: environment.baseUrl + command + inventoryBaseUrl + '/stock/add',
  substractStock: environment.baseUrl + command + inventoryBaseUrl + '/stock/substract'
}

// Genre endpoints
export const queryGenreEndpoint = {
  findByName: environment.baseUrl + query + genreBaseUrl + '/find-by-name',
  findAll: environment.baseUrl + query + genreBaseUrl + '/find-all',
};


export const queryBrandsEndpoint = {
  filter: environment.baseUrl + query + brandBaseUrl + '/filter',
  allEnabled: environment.baseUrl + query + brandBaseUrl + '',
  allEnabledAndOrder: environment.baseUrl + query +  brandBaseUrl + '/order-by-asc',
  page: environment.baseUrl + query + brandBaseUrl + page ,
  pageSort: environment.baseUrl + query + brandBaseUrl+ '/page/sort',
  findAll: environment.baseUrl + query + brandBaseUrl,
  findById: environment.baseUrl + query + brandBaseUrl + path,
}




export const queryCommerce = {
  all: environment.baseUrl + query + commerceBaseUrl,
  page: environment.baseUrl + query + commerceBaseUrl + page

}
