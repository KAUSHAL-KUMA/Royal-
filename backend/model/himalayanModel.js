import mongoose from "mongoose";

const himalayanSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        default: "Himalayan"
    },
    variant: {
        type: String,
        required: true,
        enum: ["Himalayan 450", "Himalayan 411"],
        default: "Himalayan 450"
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    engine: {
        cc: {
            type: Number,
            required: true
        },
        power: {
            type: String,
            required: true
        },
        torque: {
            type: String,
            required: true
        },
        cooling: {
            type: String,
            default: "Liquid Cooled"
        }
    },
    mileage: {
        type: String,
        required: true
    },
    colors: [{
        name: {
            type: String,
            required: true
        },
        hexCode: {
            type: String,
            default: "#000000"
        }
    }],
    images: [{
        url: {
            type: String,
            required: true
        },
        alt: {
            type: String,
            default: "Himalayan Bike"
        }
    }],
    specifications: {
        dimensions: {
            length: {
                type: String,
                required: true
            },
            width: {
                type: String,
                required: true
            },
            height: {
                type: String,
                required: true
            },
            wheelbase: {
                type: String,
                required: true
            },
            groundClearance: {
                type: String,
                required: true
            }
        },
        weight: {
            type: String,
            required: true
        },
        fuelCapacity: {
            type: String,
            required: true
        },
        transmission: {
            type: String,
            default: "6 Speed Manual"
        },
        brakes: {
            front: {
                type: String,
                default: "Disc"
            },
            rear: {
                type: String,
                default: "Disc"
            }
        },
        suspension: {
            front: {
                type: String,
                default: "Telescopic Fork"
            },
            rear: {
                type: String,
                default: "Monoshock"
            }
        },
        tyres: {
            front: {
                type: String,
                required: true
            },
            rear: {
                type: String,
                required: true
            }
        }
    },
    features: [{
        type: String
    }],
    availability: {
        type: String,
        enum: ["Available", "Out of Stock", "Upcoming"],
        default: "Available"
    },
    stock: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const Himalayan = mongoose.model("Himalayan", himalayanSchema);

export default Himalayan;

