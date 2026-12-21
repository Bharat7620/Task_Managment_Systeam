const roleMiddleware = (roles) =>{
    return (req,res,next) =>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                message: "you are not allowed to access this"
            })
        }
        next();
    }
}
module.exports = roleMiddleware;