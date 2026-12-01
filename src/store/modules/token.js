// const API_URL = 'https://apinote.clickable.agency/api';
// import API_URL from '@/store/api_url.js';

export default {
    tokenModule: {
        state: {
          token: {
              type: String,
              default: ''
          }
        },
      
        mutations: {
          setToken(state, token) {
              state.token = token;
          },
      
          removeToken(state) {
              state.token = null;
          },
        },

        action: {
            setToken({commit}, token) {
                return new Promise(resolve => {
                    commit('setToken', token);
                    resolve()
                })
            },
        }
    }
}