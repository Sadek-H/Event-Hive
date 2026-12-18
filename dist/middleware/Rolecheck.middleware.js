export const Rolecheck = (req, res, next) => {
    if (res.locals.user.role !== 'organizer') {
        return res.status(403).json({
            success: false,
            message: "Only organizers can perform this action"
        });
    }
    next();
};
//# sourceMappingURL=Rolecheck.middleware.js.map