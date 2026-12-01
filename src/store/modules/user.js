import { createStore } from 'vuex';

const API_URL = 'https://apinote.clickable.agency/api';

export default createStore({
  state: {
    token: {
        type: String,
        default: ''
    },
    
    user: {},
  },

  getters: {

  },

  actions: {

  },

  modules: {

  }
})
