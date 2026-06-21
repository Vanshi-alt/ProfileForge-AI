const validateProfileInput = (req, res, next) => {
  const { name, role, skills } = req.body;
  if (!name || !role || !skills) {
    return res.status(400).json({ 
      success: false, 
      error: "Name, Role, and Skills are mandatory fields." 
    });
  }
  next();
};

module.exports = validateProfileInput;