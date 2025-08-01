const http=require('http');
const fs=require('fs');
const path=require('path');

  const server=http.createServer((req,res)=>{

    const filePath=path.join(__dirname,'public', req.url==='/'?'index.html':req.url)

    // console.log(filePath);

    const ext=path.extname(filePath);

    const ContentType=(ext==='.html')?'text/html':'text/css';

    // console.log(ContentType);

      fs.readFile(filePath,'utf8',(error,content)=>{

        if(error){
          fs.readFile(path.join(__dirname,'public', '404.html'),(error,content)=>{
               res.writeHead(404,{'content-type':'text/html'})
               res.end(content);

          })
        }
        else{
           res.writeHead(200,{'content-type':ContentType});
          res.end(content);

        }
        
      })
    


    // else if(req.url==='/about'){
    //     fs.readFile(path.join(__dirname,'public','about.html'),'utf8',(error,content)=>{
    //         if(error) throw error;
    //          res.writeHead(200,{'content-type':'text/html'})
    //          res.end(content);
    //     })
    // }


    //  else if(req.url==='/contact'){
    //     fs.readFile(path.join(__dirname,'public','contact-me.html'),'utf8',(error,content)=>{
    //         if(error)  throw error;
    //          res.writeHead(200,{'content-type':'text/html'})
    //          res.end(content);
            
    //     });

    // }


    // else{
    //    fs.readFile(path.join(__dirname,'public','404.html'),'utf8',(error,content)=>{
    //     if(error) throw error;
    //     res.writeHead(200,{'content-type':'text/html'});
    //     res.end(content);
    // })

    // }
    
  
})


server.listen(8080);