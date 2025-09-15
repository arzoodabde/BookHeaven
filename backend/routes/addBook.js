const router = require("express").Router();
const User = require("../models/user");
const jwt = require("jsonwebtoken");
const Books = require("../models/book");
const { authenticateToken } = require("./userAuth");

// Add-Book functionality
router.post("/add-book", authenticateToken, async (req, res) => {
  try {
    const { id } = req.headers;
    const user = await User.findById(id);
    if (user.role !== "admin") {
      return res
        .status(400)
        .json({ message: "You dot have access to perform admin work" });
    }

    const book = new Books({
      url: req.body.url,
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      desc: req.body.desc,
      language: req.body.language,
    });
    await book.save();
    res.status(200).json({ message: "Book addedd seccessfully!.." });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" });
  }
});

//update book functionality
router.put("/update-book", authenticateToken, async (req, res) => {
  try {
    // console.log("request body",req.body);

    const { bookid } = req.headers;

    const updateBook = await Books.findByIdAndUpdate(bookid, {
      url: req.body.url,
      title: req.body.title,
      author: req.body.author,
      price: req.body.price,
      desc: req.body.desc,
      language: req.body.language,
    });

    return res.status(200).json({ message: "Book update successfully!.. " });
  } catch (error) {
    res.status(500).json({ message: "Internal Server error" });
  }
});

//delete book functionality
router.delete("/delete-book", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.headers;
    await Books.findByIdAndDelete(bookid);
    return res.status(200).json({ message: "book deleted successfully!..." });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

//get all books

router.get("/get-all-books", async (req, res) => {
  try {
    const books = await Books.find().sort({ createdAt: -1 });
    return res.status(200).json({ 
      message: "Success", 
      data: books });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

//get recently added books limit 4

router.get("/get-recent-books", async (req, res) => {
  try {
    const books = await Books.find().sort({ createdAt: -1 }).limit(3);
    return res.status(200).json({ 
      message: "Success", 
      data: books });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
});


//get book by id

router.get("/get-book-information/:bookid",async (req,res) => {
  try{
    const {bookid} = req.params;
    console.log(bookid);
    
    const book = await Books.findById(bookid);

    if(book == null){
      return res.status(400).json({message : "Book doesnot exist."});
    }

    return res.status(200).json({book});

  }catch{
    return res.status(500).json({message : "Internal Server Error"});
  }
});
module.exports = router;
