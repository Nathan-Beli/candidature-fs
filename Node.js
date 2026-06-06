app.get('/dashboard', (req, res) => {
    if (!req.isAuthenticated()) return res.redirect('/login');

    const ADMIN_ID = '1016479613297369139';

    if (req.user.id === ADMIN_ID) {
        // Redirige vers la page de création de formulaire
        res.render('create-form'); 
    } else {
        // Redirige vers la page de candidature (HTML statique)
        res.sendFile(__dirname + '/public/candidature.html');
    }
});
