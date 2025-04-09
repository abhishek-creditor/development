const {createPillar, getAllPillars, getPillarById, updatePillar} = require('../../../model/pillar.model')



const createPillarController = async (req, res) => {
    const {name, description, price, duration_months} = req.body;

    if (!name || !description || !price) {
        return res.status(400).json({ error: 'Name, description, and price are required' });
      }
      if (typeof price !== 'number' || price <= 0) {
        return res.status(400).json({ error: 'Price must be a positive number' });
      }

    try{
      const newPillar = await createPillar({name, description, price, duration_months})

      return res.status(200).json({msg: `New Pillar Created Successfully`, newPillar})
    }
    catch(err){
        console.error(`Error on creating pillar controller : ${err.message}`)
        return res.status(500).json({msg: `Error on creating pillar controller : ${err.message}`})
    }
}


const getAllPillarsController = async (req, res) => {
    try{
     const pillars = await getAllPillars()
        return res.status(200).json({msg: `All Pillars`, pillars})
    }
    catch(err){
        console.error(`Error on getting all pillars controller : ${err.message}`)
        return res.status(500).json({msg: `Error on getting all pillars controller : ${err.message}`})
    }
}

const getPillarByIdController = async (req, res) => {
    try{
     const pillar = await getPillarById(req.params.id);
     if(!pillar) {
        return res.status(404).json({ msg: `Pillar with id ${req.params.id} not found` });
     }
     return res.status(200).json({msg: `Pillar with id ${req.params.id}`, pillar})
    }
    catch(err) {
        console.error(`Error on getting pillar by id controller : ${err.message}`)
        return res.status(500).json({msg: `Error on getting pillar by id controller : ${err.message}`})
    }
}

const updatePillarController = async (req,res) => {
  
        const {name, description, price, duration_months} = req.body;
        const {id} = req.params;

        if(!id) {
            return res.status(400).json({msg: `Pillar id is required`})
        }

        if(!name && !description && !price && !duration_months) {
            return res.status(400).json({msg: `At least one field is required to update`})
        }

        // if (price && (typeof price !== 'number' || price <= 0)) {
        //     return res.status(400).json({ error: 'Price must be a positive number' });
        // }

    try{
        const pillarData = {name, description, price, duration_months}
        const updatedPillar = await updatePillar(id, pillarData);
        return res.status(200).json({msg: `Pillar with id ${id} updated successfully`, updatedPillar})
    }
    catch(err){
        console.error(`Error on updating pillar controller : ${err.message}`)
        return res.status(500).json({msg: `Error on updating pillar controller : ${err.message}`})
    }
}

module.exports = {
    createPillarController,
    getAllPillarsController,
    getPillarByIdController,
    updatePillarController
}