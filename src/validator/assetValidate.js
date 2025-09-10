const Joi = require('joi');

const AssetSchema = Joi.object({
    title : Joi.string().max(200).required(),
    description : Joi.string().optional(),
    file_type : Joi.string().valid('IMAGE' ,'VIDEO','AUDIO','TEXT_FILE','PDF').required(),
    category_id : Joi.string().required(),
    organization_id : Joi.string().optional(),
    imageUrl: Joi.string().uri().optional() // Add this line
})

const getAssetSchema = Joi.object({
    organization_id : Joi.string().optional(),
    category_id : Joi.string().optional(),
})

const updateAsssetSchema = Joi.object({
    title : Joi.string().max(200).required(),
    description : Joi.string().optional(),
})

const organizationSchema = Joi.object({
    name : Joi.string().required(),
    description : Joi.string().optional(),
})


const categorySchema = Joi.object({
    name : Joi.string().required(), 
    organization_id : Joi.string().required(),
})

const querySchema = Joi.object({
    query : Joi.string().required(),
})


module.exports = {
    AssetSchema,
    getAssetSchema,
    updateAsssetSchema,
    organizationSchema,
    categorySchema,
    querySchema,
}