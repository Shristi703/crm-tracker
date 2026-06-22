import Opportunity from '../models/Opportunity.js';

export const getOpportunities = async (req, res, next) => {
    try {
        const opportunities = await Opportunity.find().populate('owner', 'name email').sort({ createdAt: -1 });
        res.status(200).json(opportunities);
    } catch (error) {
        next(error);
    }
};

export const createOpportunity = async (req, res, next) => {
    try {
        const {
            customerName,
            contactName,
            contactEmail,
            contactPhone,
            requirement,
            estimatedValue,
            stage,
            priority,
            nextFollowUpDate,
            notes,
        } = req.body;

        if (!customerName || !requirement) {
            res.status(400);
            throw new Error('Please provide customerName and requirement');
        }

        const opportunity = await Opportunity.create({
            owner: req.user.id,
            customerName,
            contactName,
            contactEmail,
            contactPhone,
            requirement,
            estimatedValue,
            stage,
            priority,
            nextFollowUpDate,
            notes,
        });

        res.status(201).json(opportunity);
    } catch (error) {
        next(error);
    }
};

export const getOpportunityById = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id).populate('owner', 'name email');

        if (!opportunity) {
            res.status(404);
            throw new Error('Opportunity not found');
        }

        res.status(200).json(opportunity);
    } catch (error) {
        next(error);
    }
};

export const updateOpportunity = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            res.status(404);
            throw new Error('Opportunity not found');
        }

        // Check for user
        if (!req.user) {
            res.status(401);
            throw new Error('User not found');
        }

        // Make sure the logged in user matches the opportunity owner
        if (opportunity.owner.toString() !== req.user.id) {
            res.status(403);
            throw new Error('User not authorized to update this opportunity');
        }

        const updatedOpportunity = await Opportunity.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedOpportunity);
    } catch (error) {
        next(error);
    }
};

export const deleteOpportunity = async (req, res, next) => {
    try {
        const opportunity = await Opportunity.findById(req.params.id);

        if (!opportunity) {
            res.status(404);
            throw new Error('Opportunity not found');
        }

        // Check for user
        if (!req.user) {
            res.status(401);
            throw new Error('User not found');
        }

        // Make sure the logged in user matches the opportunity owner
        if (opportunity.owner.toString() !== req.user.id) {
            res.status(403);
            throw new Error('User not authorized to delete this opportunity');
        }

        await opportunity.deleteOne();

        res.status(200).json({ id: req.params.id });
    } catch (error) {
        next(error);
    }
};
