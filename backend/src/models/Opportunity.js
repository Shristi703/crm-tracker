import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema(
    {
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        customerName: {
            type: String,
            required: [true, 'Please add a customer name'],
        },
        contactName: {
            type: String,
        },
        contactEmail: {
            type: String,
        },
        contactPhone: {
            type: String,
        },
        requirement: {
            type: String,
            required: [true, 'Please add a requirement summary'],
        },
        estimatedValue: {
            type: Number,
            min: [0, 'Estimated value cannot be negative'],
        },
        stage: {
            type: String,
            enum: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'],
            default: 'New',
        },
        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High'],
            default: 'Medium',
        },
        nextFollowUpDate: {
            type: Date,
        },
        notes: {
            type: String,
        },
    },
    { timestamps: true }
);

const Opportunity = mongoose.model('Opportunity', opportunitySchema);
export default Opportunity;
