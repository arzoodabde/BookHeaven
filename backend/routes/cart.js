const router = require("express").Router();
const User = require("../models/user");
const { authenticateToken } = require("./userAuth");

//put book to cart

router.put("/add-to-cart", authenticateToken, async (req, res) => {
  try {
    const { bookid, id } = req.headers;
    const userData = await User.findById(id);
    const isBookInCart = userData.cart.includes(bookid);

    if (isBookInCart) {
      return res.status(200).json({
        status: "Success",
        message: "Book is Already in cart",
      });
    }

    await User.findByIdAndUpdate(id, {
      $push: { cart: bookid },
    });

    return res.status(200).json({
      status: "Success",
      message: "Book added to cart",
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});

//remove from cart
router.put("/remove-from-cart/:bookid", authenticateToken, async (req, res) => {
  try {
    const { bookid } = req.params;
    const { id } = req.headers;
    await User.findByIdAndUpdate(id, {
      $pull: { cart: bookid },
    });

    return res.status(200).json({
      status: "Success",
      message: "Book removed from Cart",
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
});

//get cart of a particular user

router.get("/get-user-cart",authenticateToken, async (req,res) => {
    try{
        const {id} = req.headers;
        const userData = await User.findById(id).populate("cart");
        const cart = userData.cart.reverse();

        return res.status(200).json({
            status : "Success",
            data : cart,
        });

    }catch(error){
        return res.status(500).json({message : "Internal Server Error"});
    }
});

module.exports = router;
