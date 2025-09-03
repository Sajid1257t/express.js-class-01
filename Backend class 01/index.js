
// console.log('backend Start')
// console.log('samaj Aya k nai');
// console.log('yes');

import express, { request, response } from 'express';
import { userdata } from './.vscode/data.js';

const app = express();

app.get('/',(request,response)=>{
    response.send("server running")
});
app.get('/product',(request,response)=>{
    response.send("Product Found")
});
app.get('/user',(request,response)=>{
    response.send("userFound")
});
app.get('/find',(request,response)=>{
    response.send("find is Found")
});
app.get('/api/user',(request,response)=>{
    response.send(userdata)
})

// http://localhost:5000

app.listen(8000, ()=>{
    console.log('server is now run')
    
});