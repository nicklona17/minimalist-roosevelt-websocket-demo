module.exports = (router, app) => {
  router.route('/').get(async (req, res) => {
    const model = await require('models/homepage')(req, res)
    model.content.pageTitle = 'Homepage'
    model.port = app.get('params').https.port
    res.render('homepage', model)
  })
}
