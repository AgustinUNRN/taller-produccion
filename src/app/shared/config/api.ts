
import {environment} from "../../environments/environment";

const query = 'query-';
const command = 'command-';
const movieBaseUrl = 'movies';

const image = 'image';
const page = '/page' ;
const path = '/'
const userBaseUrl = 'users';
const username = 'username';
const name: string = 'name';

const commerce = 'commerces';
const genreBaseUrl = 'genres';
const title = 'title';
export const queryMoviesEndpoint = {
  page: environment.baseUrl + query + movieBaseUrl +page,
  sort: environment.baseUrl + query + movieBaseUrl +'/page/sort',
  filter: environment.baseUrl + query + movieBaseUrl + '/filter',
  getByBarcode: environment.baseUrl + query + movieBaseUrl + '/barcode',
  getByDescription: environment.baseUrl + query + movieBaseUrl + '/description',
  all: environment.baseUrl + query + movieBaseUrl,
  findById: environment.baseUrl + query + movieBaseUrl + path,
  findByCommerce: environment.baseUrl + query + movieBaseUrl + path + commerce + path,
  findByTitle: environment.baseUrl + query + movieBaseUrl + path + title + path ,
}
export const commandMoviesEndpoint = {
  create: environment.baseUrl + command + movieBaseUrl,
  update: environment.baseUrl + command + movieBaseUrl,
  delete: environment.baseUrl + command + movieBaseUrl,
  uploadImage: environment.baseUrl + command + movieBaseUrl + path + image,
  deleteImage: environment.baseUrl + command + movieBaseUrl + path + image,
}
// Genre endpoints
export const queryGenreEndpoint = {
  findByName: environment.baseUrl + query + genreBaseUrl + '/find-by-name',
  findAll: environment.baseUrl + query + genreBaseUrl,
  findById: environment.baseUrl + query + genreBaseUrl + path,

};
export const commandGenreEndpoint = {
  url: environment.baseUrl + command + genreBaseUrl ,

};
