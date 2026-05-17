// validateQuery.js - Route-specific query validation middleware

const validateQuery = (req, res, next) => {
    const { minCredits, maxCredits } = req.query;

    const min = minCredits !== undefined ? parseInt(minCredits) : undefined;
    const max = maxCredits !== undefined ? parseInt(maxCredits) : undefined;

    if (min !== undefined && isNaN(min)) {
        return res.status(400).json({ error: "minCredits must be a valid integer" });
    }

    if (max !== undefined && isNaN(max)) {
        return res.status(400).json({ error: "maxCredits must be a valid integer" });
    }

    if (min !== undefined && max !== undefined && min > max) {
        return res.status(400).json({ error: "Invalid credit range: minCredits cannot be greater than maxCredits" });
    }

    // Attach parsed values to req so the route handler can reuse them
    req.parsedCredits = { min, max };

    next();
};

export default validateQuery;