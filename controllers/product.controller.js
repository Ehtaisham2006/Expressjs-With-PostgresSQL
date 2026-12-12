import {
  createProduct,
  getAllProducts,
  getProductById
} from "../models/product.model.js";

export const addProduct = async (req, res) => {
  try {
    const {
      product_number,
      name,
      description,
      price,
      material,
      leather_type,
      jacket_style,
      color,
      sizes,
      gender,
      stock_quantity
    } = req.body;

    if (!product_number || !name || !price) {
      return res.status(400).json({
        success: false,
        message: "Product number, name and price required"
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid positive price"
      });
    }

    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please upload jacket images"
      });
    }

    let parsedSizes = [];

    try {
      parsedSizes = sizes ? JSON.parse(sizes) : [];
    } catch {
      return res.status(400).json({
        success: false,
        message: "Sizes must be a valid JSON array"
      });
    }

    if (!Array.isArray(parsedSizes)) {
      return res.status(400).json({
        success: false,
        message: "Sizes must be an array"
      });
    }

    const imageUrls = req.files.map(file =>
      `${req.protocol}://${req.get("host")}/uploads/${file.filename}`
    );

    const result = await createProduct({
      user_id: req.user.id,
      product_number,
      name,
      description,
      price,
      material,
      leather_type,
      jacket_style,
      color,
      sizes: parsedSizes,
      gender,
      image_url: imageUrls,
      stock_quantity: stock_quantity || 0
    });

    res.status(201).json({
      success: true,
      message: "Leather jacket added successfully",
      product: result.rows[0]
    });

  } catch (error) {
    console.error(error);

    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Product number already exists"
      });
    }

    res.status(500).json({
      success: false,
      message: "Product creation failed"
    });
  }
};

export const getProducts = async (req, res) => {
  try {
    const result = await getAllProducts();

    res.json({
      success: true,
      products: result.rows
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch products"
    });
  }
};


export const getSingleProduct = async(req , res)=>{
  try{
   const {id} = req.params;

   const result = await getProductById(id);

   if(result.rows.length==0){
    return res.status(404).json({
      success : false,
      message: "Product not found",
    })
   }

   res.status(200).json({
    success : true,
    product: result.rows[0]
   })
  }catch(error){
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
    })
     
  }

}