//app code
const express =require('express');
const app=express();
app.get('/',(req,res)=>{
    res.send('Hellow from Node.js ! and am ROZIIIIIIIIIII');
});
app.listen(6000,()=>{
    console.log('Server running on port 6000');
})