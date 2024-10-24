
export const navigation = {

    error: "mercadopago-error",
    home : 'home',
    pages : 'pages',
    login : 'login',
    users : 'users',
    products: 'products',
    sales : 'sales',
    productTypes : 'product-types',
    list : 'list',
    detail : 'detail',
    register : 'register',
    providers : 'providers',
    brands : 'brands',
    notes : 'notes',
    purchases : 'purchases',
    update: 'update',
    paramList: 'list/:title/:message',
    id: '/:id',
    search: "savvy-search",
    report: "report",
    pays:"pays",
  endorsements: "endorsements",
  movies: "movies",
  moviesAdmin: "movies-admin",
  genres: "genres-admin",
  shoppingCart: "shopping-cart",


}

export const userNavigation = {
  list: navigation.pages + '/' + navigation.users + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.users + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.users + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.users + '/' + navigation.update ,
}
export const paysNavigation = {
  pays: navigation.pages + '/' + navigation.pays + '/' + navigation.list,
  register: navigation.pages + '/' + navigation.pays + '/' + navigation.register,

}
export const productNavigation = {
  list: navigation.pages + '/' + navigation.products + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.products + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.products + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.products + '/' + navigation.update ,
}

export const saleNavigation = {
  list: navigation.pages + '/' + navigation.sales + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.sales + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.sales + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.sales + '/' + navigation.update,
}
export const productTypeNavigation = {
  list: navigation.pages + '/' + navigation.productTypes + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.productTypes + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.productTypes + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.productTypes + '/' + navigation.update,
}
export const loginNavigation = {
  login: navigation.login,
}
export const providerNavigation = {
    list: navigation.pages + '/' + navigation.providers + '/' + navigation.list,
    paramList: navigation.pages + '/' + navigation.providers + '/' + navigation.paramList,
    register: navigation.pages + '/' + navigation.providers + '/' + navigation.register,
    update: navigation.pages + '/' + navigation.providers + '/' + navigation.update,

}
export const brandNavigation = {
  list: navigation.pages + '/' + navigation.brands + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.brands + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.brands + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.brands + '/' + navigation.update,
}
export const noteNavigation = {
  list: navigation.pages + '/' + navigation.notes + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.notes + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.notes + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.notes + '/' + navigation.update,
}
export const purchaseNavigation = {
  list: navigation.pages + '/' + navigation.purchases + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.purchases + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.purchases + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.purchases + '/' + navigation.update,
}

export const endorsementNavigation = {
  list: navigation.pages + '/' + navigation.endorsements + '/' + navigation.list,
  paramList: navigation.pages + '/' + navigation.endorsements + '/' + navigation.paramList,
  register: navigation.pages + '/' + navigation.endorsements + '/' + navigation.register,
  update: navigation.pages + '/' + navigation.endorsements + '/' + navigation.update,
}
export const notFoundNavigation = {
error:navigation.pages + '/'+ navigation.error
}
