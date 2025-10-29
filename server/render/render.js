

// Render guest page
export const guestRoute = (req, res) => {
    res.render('guestIndex');
};

export const homeRoute = (req, res) => {
  res.render('index');
};


// Get Admin Home
export const adminHomeRoute = (req, res) => {
    const user = req.isAuthenticated() ? req.user : null;
    res.render('index-admin', { user });
};