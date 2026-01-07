let router =require('express').Router()
let getfact=require('../controllers/fact.controllers');
router.get( `/fact`,getfact)
module.exports=router