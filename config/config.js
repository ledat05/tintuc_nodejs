const express = require('express');
const rootRouter= require('../routes/rootroute');
const session = require('express-session');
const app = express();

const config = (app) =>{
    app.use(session({
        secret:'c23s',
        resave:false,
        saveUninitialized:true
    }));
    app.set("view engine","ejs");
    app.set('views','./views');
    
    app.use(express.static('./public'));
    app.use(express.urlencoded({extended:true}));


    app.use('/',rootRouter);
}
module.exports=config;
