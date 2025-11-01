import express from "express";
import experiencesModel from "../models/experience.js"; // ✅ include .js if using ES Modules

const experienceRouter = express.Router();

experienceRouter.get("/experiences", async (req, res) => {
  try {
    // Fetch data from MongoDB
    const experiencesData = await experiencesModel.find();

    // If no data exists, insert sample data
    if (experiencesData.length === 0) {
       const sampleData = [
               {
                 image: "https://plus.unsplash.com/premium_photo-1661962496787-923c1cfd3695?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
                 destination: "Bungee Jumping Manali",
                 city: "Himachal Pradesh",
                description: "Feel the thrill of bungee jumping surrounded by snow-capped mountains and the stunning Beas River valley in Manali.",
               price: 3500
             },
     {
       image: "https://plus.unsplash.com/premium_photo-1661872988938-b68d3dcca5b1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
        destination: "Nandi Hills Sunrise Bengaluru",
        city: "Karnataka",
        description: "Witness a magical sunrise at Nandi Hills, with clouds drifting below your feet and cool morning breeze near Bengaluru.",
       price: 100
     },
    {
      image: "https://media.istockphoto.com/id/1477401157/photo/boat-in-sundarban.jpg?s=1024x1024&w=is&k=20&c=UxHeWe6ERAOOMVVZuBonCPAhUaiUN10Pa2uSbTzXI8k=",
      destination: "Boat Cruise Sunderban",
      city: "West Bengal",
      description: "Cruise through the mangrove forests of the Sundarbans, spotting crocodiles, birds, and maybe even a Royal Bengal Tiger.",
      price: 2500
    },
    {
       image: "https://images.unsplash.com/photo-1560357647-134124a2f51b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074",
       destination: "Coffee Trail Coorg",
       city: "Karnataka",
       description: "Walk through lush coffee plantations, learn about brewing, and sip fresh coffee amidst the misty hills of Coorg.",
       price: 800
  },
  {
    image: "https://plus.unsplash.com/premium_photo-1675448891151-5fbb19c7d80c?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    destination: "Araku Valley Andhra",
    city: "Andhra Pradesh",
    description: "Explore the scenic Araku Valley, famous for its waterfalls, coffee gardens, and serene green landscapes.",
    price: 1800
  },
              {
                 image: "https://images.unsplash.com/photo-1659126574791-13313aa424bd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1932",
                 destination: "Mysore Palace",
                 city: "Karnataka",
                 description: "A majestic royal residence with Indo-Saracenic architecture, illuminated beautifully at night.",
                  price: 180
              },
             {
                image: "https://plus.unsplash.com/premium_photo-1667668669651-ad440e3c5614?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
                destination: "Chikmagalur",
                city: "Karnataka",
                description: "Famous for its coffee estates, misty hills, and scenic waterfalls – a paradise for nature lovers.",
                 price: 210
                },
              {
                image: "https://images.unsplash.com/photo-1660918738010-295b09857f93?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=702",
                destination: "Ooty",
                city: "Tamil Nadu",
                description: "A picturesque hill station in the Nilgiri Hills known for tea gardens and cool mountain air.",
                price: 240
             } ,
            {
              image: "https://plus.unsplash.com/premium_photo-1666805690345-a3274a3a1789?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
              destination: "Chennai Marina Beach",
              city: "Tamil Nadu",
              description: "Relax at one of India’s longest urban beaches, perfect for sunrise views and evening strolls.",
             price: 150
            }
        ]

      const insertedData = await experiencesModel.insertMany(sampleData);
      return res.status(201).json({
        status: "success",
        message: "Sample experiences added successfully.",
        data: insertedData
      });
    }

    // If data already exists, send it to frontend
    return res.status(200).json({
      status: "success",
      message: "Experiences fetched successfully.",
      data: experiencesData
    });

  } catch (error) {
    console.error("Error fetching experiences:", error);
    return res.status(500).json({
      status: "error",
      message: "Server error while fetching experiences.",
      error: error.message
    });
  }
});

experienceRouter.get("/experiences/:id",async (req,res) => {
  try {
    
     const {id} = req.params;
     const experience = await experiencesModel.findById(id)
     if(!experience)
     {
        return res.status(400).json({
          status:"error",
          message:"experience not found"
        })
     }
    res.status(200).json({
      status:"success",
      data: experience,
    })
  } catch (error) {
      console.log("Error fetching experiencce",error)
      res.status(500).json({
        status:"error",
        message:"server error while fetching experience details",
      })
  }
})

export default experienceRouter;
