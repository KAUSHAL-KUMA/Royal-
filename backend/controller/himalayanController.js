import Himalayan from "../model/himalayanModel.js";

// Create a new Himalayan bike
export const createHimalayan = async (req, res) => {
    try {
        const himalayan = new Himalayan(req.body);
        const savedHimalayan = await himalayan.save();
        res.status(201).json({
            success: true,
            message: "Himalayan bike created successfully",
            data: savedHimalayan
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error creating Himalayan bike",
            error: error.message
        });
    }
};

// Get all Himalayan bikes
export const getAllHimalayan = async (req, res) => {
    try {
        const himalayans = await Himalayan.find({ isActive: true });
        res.status(200).json({
            success: true,
            count: himalayans.length,
            data: himalayans
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Himalayan bikes",
            error: error.message
        });
    }
};

// Get Himalayan bike by ID
export const getHimalayanById = async (req, res) => {
    try {
        const { id } = req.params;
        const himalayan = await Himalayan.findById(id);
        
        if (!himalayan) {
            return res.status(404).json({
                success: false,
                message: "Himalayan bike not found"
            });
        }

        res.status(200).json({
            success: true,
            data: himalayan
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Himalayan bike",
            error: error.message
        });
    }
};

// Update Himalayan bike by ID
export const updateHimalayan = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedHimalayan = await Himalayan.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedHimalayan) {
            return res.status(404).json({
                success: false,
                message: "Himalayan bike not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Himalayan bike updated successfully",
            data: updatedHimalayan
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: "Error updating Himalayan bike",
            error: error.message
        });
    }
};

// Delete Himalayan bike by ID (soft delete)
export const deleteHimalayan = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedHimalayan = await Himalayan.findByIdAndUpdate(
            id,
            { isActive: false },
            { new: true }
        );

        if (!deletedHimalayan) {
            return res.status(404).json({
                success: false,
                message: "Himalayan bike not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Himalayan bike deleted successfully",
            data: deletedHimalayan
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting Himalayan bike",
            error: error.message
        });
    }
};

// Get Himalayan bikes by variant
export const getHimalayanByVariant = async (req, res) => {
    try {
        const { variant } = req.params;
        const himalayans = await Himalayan.find({ 
            variant: variant,
            isActive: true 
        });

        res.status(200).json({
            success: true,
            count: himalayans.length,
            data: himalayans
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Himalayan bikes by variant",
            error: error.message
        });
    }
};

// Get Himalayan bikes by availability
export const getHimalayanByAvailability = async (req, res) => {
    try {
        const { availability } = req.params;
        const himalayans = await Himalayan.find({ 
            availability: availability,
            isActive: true 
        });

        res.status(200).json({
            success: true,
            count: himalayans.length,
            data: himalayans
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Himalayan bikes by availability",
            error: error.message
        });
    }
};

