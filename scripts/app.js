console.log('JS loaded!!!');

const app = Vue.createApp({
    data() {
             return {
            FirstName:"",
            LastName:"",
            city: London,
            province: Ontario,
            country: Canada,
            word: Word,
            }
    },
   
    

});app.mount('#app');