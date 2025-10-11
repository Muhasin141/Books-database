
const {intializeDatabase}=require("./db/db.connect")
const express=require("express")

const app=express()
const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));


app.use(express.json())

const Books=require("./models/books.models")

intializeDatabase()


async function createData(bookData){

    try{
    const book=new Books(bookData)
    const saveBook=await book.save()
    return saveBook
    }catch(error){
        console.log(error)
    }
}

app.post("/books",async (req,res)=>{
    try{

        const savedBook=await createData(req.body)
        res.status(200).json({message:"Book added successfully",book:savedBook})

    }catch(error){
        res.status(400).json({error:"Failed to post book data",details:error.message})
    }
})

async function readAllBooks(){
    try{
        const allBooks= await Books.find()
        return allBooks
    }catch(error){
        console.log(error)
    }
}

app.get("/books",async (req,res)=>{
    try{
        const books= await readAllBooks()
        if(books.length!=0){
            res.json(books)
        }else{
            res.status(500).json({error:"Failed to get the books"})
        }

    }catch(error){
        res.status(400).json({error:"Failed to get the books data",details:error.message})
    }
})

async function readBooksByTitle(titleName){
    try{
        const book= await Books.findOne({title:titleName})
        return book

    }catch(error){
        throw error

    }
}

app.get("/books/:titleName",async (req,res)=>{
    try{
        const requiredBook= await readBooksByTitle(req.params.titleName)
        if(requiredBook){
            res.status(200).json({message:"Book fetched successfully",book:requiredBook})
        }else{
            res.status(500).json({error:"Book not found"})
        }

    }catch(error){
      
        res.status(400).json({error:"Failed to find the book"})

    }
})


async function readBooksByAuthor(authorName){
    try{
        const book= await Books.find({author:authorName})
        return book

    }catch(error){
        throw error

    }

}

app.get("/books/author/:authorName",async (req,res)=>{

    try{
        const requiredBook= await readBooksByAuthor(req.params.authorName)

    if(requiredBook){
            res.status(200).json({message:"Books fetched successfully",book:requiredBook})
        }else{
            res.status(500).json({error:"Book not found"})
        }
        
    }catch(error){
      
        res.status(400).json({error:"Failed to find the book"})

    }
})

async function readBooksByGenre(genreName){
    try{
        const book= await Books.find({genre:genreName})
        return book

    }catch(error){
        throw error

    }

}

app.get("/books/genre/:genreName",async (req,res)=>{

    try{
        const requiredBook= await readBooksByGenre(req.params.genreName)

    if(requiredBook){
            res.status(200).json({message:"Books fetched successfully",book:requiredBook})
        }else{
            res.status(500).json({error:"Book not found"})
        }
        
    }catch(error){
      
        res.status(400).json({error:"Failed to find the book"})

    }
})

async function readBooksByYear(year){
    try{
        const book= await Books.find({publishedYear:parseInt(year)})
        return book

    }catch(error){
        throw error

    }

}

app.get("/books/publishedYear/:year",async (req,res)=>{

    try{
        const requiredBook= await readBooksByYear(req.params.year)

    if(requiredBook){
            res.status(200).json({message:"Books fetched successfully",book:requiredBook})
        }else{
            res.status(500).json({error:"Book not found"})
        }
        
    }catch(error){
      
        res.status(400).json({error:"Failed to find the book"})

    }
})

async function readBookAndUpdate(bookId,updateData){

    try{

        const book= await Books.findByIdAndUpdate(bookId,updateData,{new:true})
        return book

    }catch(error){
        throw error
    }


}

app.post("/books/:bookId",async (req,res)=>{
    try{
        const updatedBook= await readBookAndUpdate(req.params.bookId,req.body)
        
    if(updatedBook){
            res.status(200).json({message:"Book updated successfully",book:updatedBook})
        }else{
            res.status(500).json({error:"Book does not exist"})
        }
        
    }catch(error){
      
        res.status(400).json({error:"Failed to update book"})

    }
})

async function readBookByTitleAndUpdate(titleName,updateData){

    try{

        const book= await Books.findOneAndUpdate({title:titleName},updateData,{new:true})
        return book

    }catch(error){
        throw error
    }


}

app.post("/books/title/:titleName",async (req,res)=>{
    try{
        const updatedBook= await readBookByTitleAndUpdate(req.params.titleName,req.body)
        
    if(updatedBook){
            res.status(200).json({message:"Book updated successfully",book:updatedBook})
        }else{
            res.status(500).json({error:"Book does not exist"})
        }
        
    }catch(error){
      
        res.status(400).json({error:"Failed to update book"})

    }
})

async function deleteBookById(bookId){

    try{

        const book= await Books.findByIdAndDelete(bookId)
        return book

    }catch(error){
        throw error
    }


}

app.delete("/books/:bookId",async (req,res)=>{
    try{
        const deletedBook= await deleteBookById(req.params.bookId)
        
  
            res.status(200).json({message:"Book deleted successfully",book:deletedBook})
        
        
    }catch(error){
      
        res.status(400).json({error:"Failed to delete book"})

    }
})

const PORT=3000

app.listen(PORT,()=>{
    console.log(`Server is running ${PORT}`)
})